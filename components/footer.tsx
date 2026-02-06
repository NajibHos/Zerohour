export default async function Footer() {

  return (
    <div className="h-auto w-full flex justify-center items-center mt-10 md:mt-18">
      <div className="container text-center">
        <p className="text-sm font-medium text-muted-foreground">
          a fun project by
          <a
            href="https://najibdev.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-0.5 underline"
          >
            Najib Hossain
          </a>
        </p>
      </div>
    </div>
  )
}