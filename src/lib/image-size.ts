export type ImageSize = {
  width: number;
  height: number;
};

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

// JPEG "start of frame" markers that carry the image dimensions
const JPEG_SOF_MARKERS = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);

function readPngSize(buffer: Buffer): ImageSize | null {
  if (buffer.length < 24 || !PNG_SIGNATURE.every((byte, i) => buffer[i] === byte)) {
    return null;
  }

  // The IHDR chunk always comes first: width and height are stored at bytes 16-23
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

function readJpegSize(buffer: Buffer): ImageSize | null {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) {
    return null;
  }

  let offset = 2;

  while (offset + 9 < buffer.length) {
    if (buffer[offset] !== 0xff) {
      return null;
    }

    const marker = buffer[offset + 1];
    const segmentLength = buffer.readUInt16BE(offset + 2);

    if (JPEG_SOF_MARKERS.has(marker)) {
      return { height: buffer.readUInt16BE(offset + 5), width: buffer.readUInt16BE(offset + 7) };
    }

    offset += 2 + segmentLength;
  }

  return null;
}

/**
 * Reads the intrinsic dimensions of a PNG or JPEG image from its header.
 * Returns null for unsupported or malformed files.
 */
export function getImageSize(buffer: Buffer): ImageSize | null {
  return readPngSize(buffer) ?? readJpegSize(buffer);
}
