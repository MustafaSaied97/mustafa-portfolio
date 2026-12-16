import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('brain GLB is complete and all embedded resources fit within its buffer', () => {
  const bytes = readFileSync('public/assets/models/human-brain.glb');
  assert.equal(bytes.toString('ascii', 0, 4), 'glTF');
  assert.equal(
    bytes.readUInt32LE(8),
    bytes.length,
    'GLB download is truncated',
  );
  const jsonLength = bytes.readUInt32LE(12);
  const model = JSON.parse(bytes.toString('utf8', 20, 20 + jsonLength));
  const binaryHeader = 20 + jsonLength;
  const binaryLength = bytes.readUInt32LE(binaryHeader);
  assert.equal(binaryHeader + 8 + binaryLength, bytes.length);
  for (const view of model.bufferViews) {
    assert.ok((view.byteOffset ?? 0) + view.byteLength <= binaryLength);
  }
  for (const image of model.images) {
    const view = model.bufferViews[image.bufferView];
    const start = binaryHeader + 8 + (view.byteOffset ?? 0);
    assert.equal(
      bytes.readUInt16BE(start),
      0xffd8,
      'JPEG texture must start with its signature',
    );
    assert.equal(
      bytes.readUInt16BE(start + view.byteLength - 2),
      0xffd9,
      'JPEG texture must be complete',
    );
  }
});
