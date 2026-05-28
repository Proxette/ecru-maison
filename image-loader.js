const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function imageLoader({ src }) {
  if (/^https?:\/\//.test(src)) return src;
  return `${basePath}${src}`;
}
