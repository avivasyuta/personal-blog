import { describe, it, expect } from 'vitest';
import { getImageSize } from '../image-size';

// Minimal headers built in memory, so the tests don't depend on images in public/

function png(width: number, height: number): Buffer {
  const header = Buffer.alloc(24);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(header, 0);
  header.writeUInt32BE(13, 8);
  header.write('IHDR', 12, 'ascii');
  header.writeUInt32BE(width, 16);
  header.writeUInt32BE(height, 20);
  return header;
}

function jpeg(width: number, height: number, { sofMarker = 0xc0, withExif = false } = {}): Buffer {
  const parts = [Buffer.from([0xff, 0xd8])];

  if (withExif) {
    // APP1 segment: marker, length (including itself), payload
    parts.push(Buffer.from([0xff, 0xe1, 0x00, 0x08, 0x45, 0x78, 0x69, 0x66, 0x00, 0x00]));
  }

  const sof = Buffer.alloc(19);
  sof.writeUInt8(0xff, 0);
  sof.writeUInt8(sofMarker, 1);
  sof.writeUInt16BE(17, 2);
  sof.writeUInt8(8, 4);
  sof.writeUInt16BE(height, 5);
  sof.writeUInt16BE(width, 7);
  parts.push(sof);

  return Buffer.concat(parts);
}

describe('getImageSize', () => {
  it('reads PNG dimensions', () => {
    expect(getImageSize(png(275, 190))).toEqual({ width: 275, height: 190 });
  });

  it('reads baseline JPEG dimensions', () => {
    expect(getImageSize(jpeg(242, 120))).toEqual({ width: 242, height: 120 });
  });

  it('reads progressive JPEG dimensions', () => {
    expect(getImageSize(jpeg(2100, 800, { sofMarker: 0xc2 }))).toEqual({ width: 2100, height: 800 });
  });

  it('skips metadata segments before the frame header', () => {
    expect(getImageSize(jpeg(798, 304, { withExif: true }))).toEqual({ width: 798, height: 304 });
  });

  it('returns null for unsupported data', () => {
    expect(getImageSize(Buffer.from('<svg></svg>'))).toBeNull();
  });
});
