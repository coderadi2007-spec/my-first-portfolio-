type Props = {
  index: string;
  title: string;
};

export default function SectionLabel({ index, title }: Props) {
  return (
    <div className="flex items-center gap-3 eyebrow">
      <span className="text-signal">[{index}]</span>
      <span>{title}</span>
    </div>
  );
}
