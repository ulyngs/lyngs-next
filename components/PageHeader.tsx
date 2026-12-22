type Props = {
  title: string;
  description?: string;
};

export default function PageHeader({ title, description }: Props) {
  return (
    <div className="man">
      <p className="font-semibold">Name</p>
      <div className="man-body">
        <h1>{title}</h1>
        {description && <p className="man-text">{description}</p>}
      </div>
    </div>
  );
}
