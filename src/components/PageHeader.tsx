export default function PageHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <section className="band-teal pb-20 pt-40 md:pb-28 md:pt-48">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        <h1 className="display max-w-[16ch] !text-[clamp(2.8rem,6.5vw,5.6rem)]">{title}</h1>
        {sub && <p className="statement mt-8 max-w-[32rem] text-[var(--on-teal-dim)]">{sub}</p>}
      </div>
    </section>
  );
}
