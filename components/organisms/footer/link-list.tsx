interface Props {
  heading: string
  data: { label: string }[]
}

export const LinkList = ({ heading, data }: Props) => (
  <section className="sm:mx-auto">
    <strong className="text-white">{heading}</strong>
    <ol className="mt-4 flex-col gap-2.5">
      {data.map(({ label }, i) => (
        <li key={i}>
          <a
            href={`#${label.toLowerCase().replaceAll(" ", "-")}`}
            dangerouslySetInnerHTML={{ __html: label }}
          />
        </li>
      ))}
    </ol>
  </section>
)
