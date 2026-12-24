import { MenuType } from "@/constants/MENU"

interface Props {
  heading: string
  data: MenuType[]
}

export const LinkList = ({ heading, data }: Props) => (
  <section className="sm:mx-auto">
    <strong className="text-white">{heading}</strong>
    <ol className="mt-4 flex-col gap-2.5">
      {data.map(({ label, path }, i) => (
        <li key={i}>
          <a
            href={path}
            dangerouslySetInnerHTML={{ __html: label }}
          />
        </li>
      ))}
    </ol>
  </section>
)
