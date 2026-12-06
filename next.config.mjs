import { createMDX } from 'fumadocs-mdx/next';
const withMDX = createMDX();
export default withMDX({
  reactStrictMode: true,
  async headers() {
    return ['/docs.md','/docs/:slug.md'].map(source=>({source,headers:[{key:'Content-Type',value:'text/markdown; charset=utf-8'}]}));
  },
  async rewrites() {
    return { beforeFiles: [{ source: '/', destination: '/landing.html' }], afterFiles: [], fallback: [] };
  },
});
