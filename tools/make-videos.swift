// Generates short silent cook-along clips from the local recipe photos.
// Usage: swift tools/make-videos.swift /tmp/recipes.json assets/videos [only-id]
import Foundation
import AVFoundation
import AppKit
import CoreGraphics

struct Recipe: Codable { let id: String; let name: String; let steps: [String] }

let args = CommandLine.arguments
guard args.count > 2 else {
  print("usage: make-videos.swift recipes.json outDir [only-id]")
  exit(1)
}
let jsonURL = URL(fileURLWithPath: args[1])
let outDir = args[2]
let onlyId: String? = args.count > 3 ? args[3] : nil
let recipes = try JSONDecoder().decode([Recipe].self, from: Data(contentsOf: jsonURL))

let W = 640
let H = 360
let FPS = 24
let DUR = 8.0
let FRAMES = Int(DUR * Double(FPS))
let photoDir = "assets/recipes"

try? FileManager.default.createDirectory(atPath: outDir, withIntermediateDirectories: true)

func cg(_ r: CGFloat, _ g: CGFloat, _ b: CGFloat, _ a: CGFloat = 1) -> CGColor {
  CGColor(red: r / 255, green: g / 255, blue: b / 255, alpha: a)
}
let forest = cg(11, 36, 28)
let gold = cg(216, 174, 98)
let cream = cg(247, 242, 230)

func drawCover(_ image: CGImage, in ctx: CGContext, zoom: CGFloat, panX: CGFloat, panY: CGFloat) {
  let iw = CGFloat(image.width), ih = CGFloat(image.height)
  let scale = max(CGFloat(W) / iw, CGFloat(H) / ih) * zoom
  let w = iw * scale, h = ih * scale
  let x = (CGFloat(W) - w) / 2 + panX
  let y = (CGFloat(H) - h) / 2 + panY
  ctx.draw(image, in: CGRect(x: x, y: y, width: w, height: h))
}

func gradient(_ ctx: CGContext, colors: [CGColor], locations: [CGFloat], from: CGPoint, to: CGPoint) {
  let space = CGColorSpaceCreateDeviceRGB()
  if let g = CGGradient(colorsSpace: space, colors: colors as CFArray, locations: locations) {
    ctx.drawLinearGradient(g, start: from, end: to, options: [])
  }
}

let para: NSMutableParagraphStyle = {
  let p = NSMutableParagraphStyle()
  p.lineHeightMultiple = 1.06
  p.lineBreakMode = .byTruncatingTail
  return p
}()

let nameFont = NSFont(name: "Georgia-Bold", size: 26) ?? NSFont.boldSystemFont(ofSize: 26)
let stepFont = NSFont(name: "Georgia", size: 16) ?? NSFont.systemFont(ofSize: 16)
let kickFont = NSFont.systemFont(ofSize: 9, weight: .semibold)
let stepLabelFont = NSFont.systemFont(ofSize: 9, weight: .semibold)

func text(_ s: String, font: NSFont, color: NSColor, rect: CGRect, kern: CGFloat = 0) {
  let attrs: [NSAttributedString.Key: Any] = [
    .font: font,
    .foregroundColor: color,
    .paragraphStyle: para,
    .kern: kern,
  ]
  NSString(string: s).draw(with: rect, options: [.usesLineFragmentOrigin, .truncatesLastVisibleLine], attributes: attrs)
}

for recipe in recipes {
  if let only = onlyId, recipe.id != only { continue }
  let photoPath = "\(photoDir)/\(recipe.id).jpg"
  guard let nsImage = NSImage(contentsOfFile: photoPath),
        let source = nsImage.cgImage(forProposedRect: nil, context: nil, hints: nil) else {
    print("skip \(recipe.id): no photo")
    continue
  }
  let outURL = URL(fileURLWithPath: "\(outDir)/\(recipe.id).mp4")
  try? FileManager.default.removeItem(at: outURL)
  let writer = try AVAssetWriter(outputURL: outURL, fileType: .mp4)
  let settings: [String: Any] = [
    AVVideoCodecKey: AVVideoCodecType.h264,
    AVVideoWidthKey: W,
    AVVideoHeightKey: H,
    AVVideoCompressionPropertiesKey: [
      AVVideoAverageBitRateKey: 560_000,
      AVVideoProfileLevelKey: AVVideoProfileLevelH264MainAutoLevel,
      AVVideoMaxKeyFrameIntervalKey: 48,
    ],
  ]
  let input = AVAssetWriterInput(mediaType: .video, outputSettings: settings)
  input.expectsMediaDataInRealTime = false
  let attrs: [String: Any] = [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32ARGB,
    kCVPixelBufferWidthKey as String: W,
    kCVPixelBufferHeightKey as String: H,
  ]
  let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: attrs)
  writer.add(input)
  guard writer.startWriting() else {
    print("start failed \(recipe.id): \(String(describing: writer.error))")
    continue
  }
  writer.startSession(atSourceTime: .zero)

  let seg = Double(recipe.steps.count)
  for i in 0..<FRAMES {
    autoreleasepool {
      var pb: CVPixelBuffer?
      CVPixelBufferCreate(kCFAllocatorDefault, W, H, kCVPixelFormatType_32ARGB, attrs as CFDictionary, &pb)
      guard let buffer = pb else { return }
      CVPixelBufferLockBaseAddress(buffer, [])
      let ctx = CGContext(
        data: CVPixelBufferGetBaseAddress(buffer),
        width: W, height: H, bitsPerComponent: 8,
        bytesPerRow: CVPixelBufferGetBytesPerRow(buffer),
        space: CGColorSpaceCreateDeviceRGB(),
        bitmapInfo: CGImageAlphaInfo.noneSkipFirst.rawValue
      )!
      ctx.setFillColor(forest)
      ctx.fill(CGRect(x: 0, y: 0, width: W, height: H))

      let t = Double(i) / Double(FRAMES)
      let zoom = 1.03 + 0.075 * CGFloat(t)
      let panX = CGFloat(sin(t * .pi * 0.9)) * 10
      let panY = CGFloat(cos(t * .pi * 0.7)) * 6
      drawCover(source, in: ctx, zoom: zoom, panX: panX, panY: panY)

      // Legibility gradients.
      gradient(ctx, colors: [cg(8, 24, 18, 0.92), cg(8, 24, 18, 0)], locations: [0, 1],
               from: CGPoint(x: 0, y: 0), to: CGPoint(x: 0, y: CGFloat(H) * 0.62))
      gradient(ctx, colors: [cg(8, 24, 18, 0.72), cg(8, 24, 18, 0)], locations: [0, 1],
               from: CGPoint(x: 0, y: CGFloat(H)), to: CGPoint(x: 0, y: CGFloat(H) - 74))

      NSGraphicsContext.saveGraphicsState()
      NSGraphicsContext.current = NSGraphicsContext(cgContext: ctx, flipped: false)

      text("SMART MEAL  ·  COOK-ALONG", font: kickFont, color: NSColor(cgColor: gold)!,
           rect: CGRect(x: 26, y: CGFloat(H) - 34, width: CGFloat(W) - 52, height: 14), kern: 1.6)
      text(recipe.name, font: nameFont, color: NSColor(cgColor: cream)!,
           rect: CGRect(x: 26, y: CGFloat(H) - 68, width: CGFloat(W) - 52, height: 32))

      let stepIndex = min(recipe.steps.count - 1, Int(t * seg))
      let step = recipe.steps[stepIndex]
      text("STEP \(stepIndex + 1) / \(recipe.steps.count)", font: stepLabelFont,
           color: NSColor(cgColor: gold)!, rect: CGRect(x: 26, y: 104, width: 200, height: 13), kern: 1.2)
      text(step, font: stepFont, color: NSColor(cgColor: cream)!,
           rect: CGRect(x: 26, y: 42, width: CGFloat(W) - 52, height: 58))

      // Progress bar.
      ctx.setFillColor(cg(255, 255, 255, 0.22))
      ctx.fill(CGRect(x: 26, y: 22, width: CGFloat(W) - 52, height: 2))
      ctx.setFillColor(gold)
      ctx.fill(CGRect(x: 26, y: 22, width: (CGFloat(W) - 52) * CGFloat(t), height: 2))

      NSGraphicsContext.restoreGraphicsState()
      CVPixelBufferUnlockBaseAddress(buffer, [])
      while !input.isReadyForMoreMediaData { usleep(1500) }
      adaptor.append(buffer, withPresentationTime: CMTime(value: CMTimeValue(i), timescale: CMTimeScale(FPS)))
    }
  }
  input.markAsFinished()
  let sem = DispatchSemaphore(value: 0)
  writer.finishWriting { sem.signal() }
  sem.wait()
  let size = (try? FileManager.default.attributesOfItem(atPath: outURL.path))?[.size] as? Int ?? 0
  print("wrote \(recipe.id).mp4  \(size / 1024) KB  status=\(writer.status.rawValue)")
}
