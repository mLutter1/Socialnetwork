// this is the error 404 page

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <p className="bg-gradient-to-br from-indigo-500 to-sky-500 bg-clip-text text-8xl font-extrabold text-transparent">
        404
      </p>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted">
        The page you&apos;re looking for doesn&apos;t exist or was moved.
      </p>
      <a href="/" className="btn-primary mt-6">
        Back to home
      </a>
    </div>
  );
}
