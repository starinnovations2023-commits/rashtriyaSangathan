export default function CurvedSplitCard({ data = {} }) {
  const {
    image = '/images/sample.jpg',
    title = 'Welcome Back',
    message = 'Here is your personalized update for today.',
    bgColor = 'rgba(255, 255, 255, 0.85)',
  } = data;

  return (
    <div
      style={{
        margin:'.1rem auto',
        display: 'flex',
        width: '100%',
        maxWidth: '1200px',
        minHeight: '500px',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
        backgroundColor: bgColor,
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
    >
      {/* Left Side: Image + Curved Divider */}
      <div
        style={{
          position: 'relative',
          flex: '1',
          backgroundImage: `url('${image}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* SVG Curve overlaying the right edge of the image */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            top: 0,
            right: '-1px',
            height: '100%',
            width: '50px',
            display: 'block',
          }}
        >
          <path d="M 100 0 C 20 30, 20 70, 100 100 Z" fill="#ffffff" fillOpacity="0.9" />
        </svg>
      </div>

      {/* Right Side: Message */}
      <div
        style={{
          flex: '1',
          padding: '36px 32px 36px 16px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <h2 style={{ margin: '0 0 12px 0', color: '#1e293b', fontSize: '1.5rem' }}>
          {title}
        </h2>
        <p style={{ margin: 0, color: '#475569', lineHeight: '1.6' }}>
          {message}
        </p>
      </div>
    </div>
  );
}
