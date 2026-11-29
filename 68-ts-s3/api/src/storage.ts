import {
  DeleteObjectCommand,
  GetObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { Upload } from '@aws-sdk/lib-storage';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

// Documents live in AWS; thumbnails in a MinIO the team runs (an S3-compatible endpoint).
const s3 = new S3Client({ region: 'eu-west-1' });
const minio = new S3Client({ endpoint: 'http://minio:9000', forcePathStyle: true });

const DOCUMENTS = 'acme-documents';

export async function saveDocument(key: string, body: Buffer) {
  // A multipart upload for large files.
  await new Upload({ client: s3, params: { Bucket: DOCUMENTS, Key: key, Body: body } }).done();
}

export async function saveThumbnail(key: string, body: Buffer) {
  await minio.send(new PutObjectCommand({ Bucket: 'thumbnails', Key: key, Body: body }));
}

export async function documentLink(key: string) {
  return getSignedUrl(s3, new GetObjectCommand({ Bucket: DOCUMENTS, Key: key }), { expiresIn: 300 });
}

export async function listDocuments() {
  const out = await s3.send(new ListObjectsV2Command({ Bucket: DOCUMENTS }));
  return (out.Contents ?? []).map((o) => o.Key);
}

export async function removeDocument(key: string) {
  await s3.send(new DeleteObjectCommand({ Bucket: DOCUMENTS, Key: key }));
  await minio.send(new DeleteObjectCommand({ Bucket: 'thumbnails', Key: key }));
}

// A tenant's own bucket: its name is known only when the code runs.
export async function exportForTenant(tenant: string, key: string, body: Buffer) {
  await s3.send(new PutObjectCommand({ Bucket: `export-${tenant}`, Key: key, Body: body }));
}
