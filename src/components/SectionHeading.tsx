type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, children, align = "left" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-sm font-bold uppercase text-aqua">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl lg:text-5xl">{title}</h2>
      {children ? <div className="mt-5 text-base leading-8 text-mist/72 sm:text-lg">{children}</div> : null}
    </div>
  );
}
