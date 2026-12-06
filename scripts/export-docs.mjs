import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';

// Export from the published Fumadocs collection at build time, never from a
// second copy of the content. The AIS collection currently uses flat MDX paths
// and JSON-quoted frontmatter. New MDX components need explicit text equivalents.
const dir='content/docs';
const meta=JSON.parse(await readFile(dir+'/meta.json','utf8'));
const slugs=meta.pages;
if(!Array.isArray(slugs)||!slugs.length||new Set(slugs).size!==slugs.length||
   slugs.some(s=>typeof s!=='string'||!/^[a-z0-9][a-z0-9-]*$/.test(s)))throw new Error('Unsupported docs metadata');
const equivalents={
  EcosystemDiagram:'**معماری اکوسیستم:** AIS → پژوهش و پلتفرم مشترک → محصولات تخصصی (Unipedia، Tai، Silicon، Khesht، AI Marketplace، AIS Assistant).',
  CoreDiagram:'**لایه‌های AIS Core (از کاربرد تا زیرساخت):** Applications → Agent Runtime → Capabilities → Knowledge Infrastructure → Model Gateway → Compute Infrastructure.',
  AgentDiagram:'**جریان اجرای عامل:** تعریف Job → کشف منابع → استخراج → اعتبارسنجی → بازبینی انسانی → انتشار کنترل‌شده.',
  RoadmapDiagram:'**ترتیب توسعه:** P0 پایلوت → P0 اعتبارسنجی در محصول → P1 استفاده مجدد و پژوهش → P2 سرمایه‌گذاری مشروط.',
  GrowthDiagram:'**چرخه رشد:** پژوهش → فناوری → محصولات → درآمد و بازخورد → سرمایه‌گذاری مجدد → پژوهش.'
};
await mkdir('public/docs',{recursive:true});
for(const f of await readdir('public/docs'))if(/^[a-z0-9-]+\.md$/.test(f))await rm('public/docs/'+f);
const index=['# AIS Documentation','','> Published AIS documentation in Markdown.','','Author: Armin','','## Documentation'];
const all=[];
for(const slug of slugs){
  const raw=await readFile(dir+'/'+slug+'.mdx','utf8');
  const match=raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if(!match)throw new Error('Invalid frontmatter: '+slug);
  const title=JSON.parse(match[1].match(/^title: (.+)$/m)[1]);
  const summary=JSON.parse(match[1].match(/^description: (.+)$/m)[1]);
  if(typeof title!=='string'||typeof summary!=='string'||/[\r\n\[\]]/.test(title)||/[\r\n]/.test(summary))throw new Error('Invalid index entry');
  let body=match[2].trim();
  body=body.replace(/^<([A-Z][A-Za-z0-9]*)\s*\/>$/gm,(_,name)=>{
    if(!Object.hasOwn(equivalents,name))throw new Error('No Markdown equivalent for '+name);
    return equivalents[name];
  });
  const url=slug==='index'?'/docs':'/docs/'+slug;
  const md='# '+title+'\n\n**Author: Armin**\n\n'+body+'\n';
  await writeFile('public'+url+'.md',md,'utf8');
  index.push('- ['+title+']('+url+'.md): '+summary);
  all.push(md);
}
await writeFile('public/llms.txt',index.join('\n')+'\n','utf8');
await writeFile('public/llms-full.txt',all.join('\n---\n\n'),'utf8');
