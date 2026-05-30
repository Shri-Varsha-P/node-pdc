import "./globals.css";

export const metadata = {
  title: "List App",
  description: "Writing a test list app",
};


export default function RootLayout( { children } ) {

  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >

      <body className="min-h-full flex flex-col">

        <>Menu</>
        <a href="/list-page">Link to List Page</a>
        <a href="/">Link to Main Page</a>

        {children}
        
      </body>
    </html>
  );

}
