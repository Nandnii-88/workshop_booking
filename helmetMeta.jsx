import { Helmet } from 'react-helmet-async';

export default function HelmetMeta({ title, description }) {
  return (
    <Helmet>
      <title>{title} | FOSSEE Workshops</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      <link rel="canonical" href={window.location.href} />
    </Helmet>
  );
}
