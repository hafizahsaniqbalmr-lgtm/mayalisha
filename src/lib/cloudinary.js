const CLOUD_NAME = 'qng1fzd0';
const UPLOAD_PRESET = 'mayalisha_unsigned';

export async function uploadCloudinaryImage(file) {
  if (!(file instanceof File) || !file.type.startsWith('image/')) throw new Error('Please select a valid image file.');
  if (file.size > 10 * 1024 * 1024) throw new Error('Image must be 10 MB or smaller.');
  const body = new FormData();
  body.append('file', file);
  body.append('upload_preset', UPLOAD_PRESET);
  body.append('folder', 'mayalisha');
  const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, { method: 'POST', body });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.secure_url) throw new Error(result.error?.message || 'Cloudinary could not upload this image. Check the upload preset settings.');
  return result.secure_url;
}
