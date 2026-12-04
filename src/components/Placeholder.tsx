import { Image as ImageIcon } from 'lucide-react'
const shots = import.meta.glob('../assets/screens/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const find = (name: string) => { const k = Object.keys(shots).find(p => p.toLowerCase().includes(`/${name.toLowerCase()}.`)); return k ? shots[k] : undefined }

type Props = { name: string; label: string; ratio?: string; frame?: 'browser' | 'phone' | 'none'; fit?: 'cover' | 'contain'; className?: string }
/** Shows src/assets/screens/<name>.(png|jpg|webp) when it exists, otherwise a clear placeholder naming the file. */
export default function Placeholder({ name, label, ratio = 'aspect-[16/10]', frame = 'browser', fit = 'cover', className = '' }: Props) {
  const src = find(name)
  const body = src
    ? <img src={src} alt={label} loading="lazy" className={`h-full w-full ${fit === 'cover' ? 'object-cover object-top' : 'object-contain p-6'}`} />
    : <div className="grid h-full place-items-center p-2 text-center text-brown/70 sm:p-4"><div className="min-w-0"><ImageIcon className="mx-auto mb-1 sm:mb-2" size={22} aria-hidden="true" /><p className="text-[11px] font-semibold leading-tight sm:text-sm">{label}</p><p className="mt-1 break-all font-mono text-[9px] sm:text-xs">{name}.png</p></div></div>
  const box = <div className={`${ratio} overflow-hidden ${src && fit === 'contain' ? 'bg-white' : 'bg-sand/60'} ${src ? '' : 'border-2 border-dashed border-brown/25'}`}>{body}</div>
  if (frame === 'phone') return <figure className={className}><div className="mx-auto max-w-[260px] overflow-hidden rounded-2xl border-4 border-brown sm:rounded-[2rem] sm:border-[7px]">{box}</div></figure>
  if (frame === 'none') return <figure className={className}><div className="overflow-hidden rounded-xl">{box}</div></figure>
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-xl border border-brown/20 bg-white shadow-[0_18px_40px_-24px_rgba(62,57,50,.45)]">
        <div className="flex gap-1.5 border-b border-brown/10 bg-ivory px-3 py-2.5" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} className="h-2.5 w-2.5 rounded-full bg-sand" />)}</div>{box}
      </div>
    </figure>
  )
}
