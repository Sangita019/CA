import { validateDocumentFiles } from './document-file.validators';

describe('validateDocumentFiles', () => {
  const pdf = () => new File(['%PDF-1.7'], 'sample.pdf', { type: 'application/pdf' });
  const image = (name = 'sample.jpg') => new File(
    [new Uint8Array([255, 216, 255, 224])], name, { type: 'image/jpeg', lastModified: 1 }
  );

  it('accepts one PDF signature', async () => {
    expect(await validateDocumentFiles([pdf()])).toBeNull();
  });

  it('accepts multiple JPEG signatures', async () => {
    expect(await validateDocumentFiles([image(), image('second.jpg')])).toBeNull();
  });

  it('rejects mixed file types', async () => {
    expect(await validateDocumentFiles([pdf(), image()])).toBe('COUNT');
  });

  it('rejects duplicate metadata', async () => {
    expect(await validateDocumentFiles([image(), image()])).toBe('DUPLICATE');
  });

  it('rejects a misleading file extension', async () => {
    expect(await validateDocumentFiles([
      new File(['not a PDF'], 'fake.pdf', { type: 'application/pdf' })
    ])).toBe('SIGNATURE');
  });

  it('rejects empty selection', async () => {
    expect(await validateDocumentFiles([])).toBe('EMPTY');
  });
});
