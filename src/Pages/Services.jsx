import React from 'react'

function Services() {
  return (
    <div className='dark:bg-zinc-800 dark:text-white sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-1'>
      <div className='container mx-auto '>
        {/* section 1 */}
        <section>
          <div>
            <h1 className='text-4xl font-bold mt-15  mb-10 '>React Services</h1>
            <div className='bg-[#DFF2FE]   py-5 pl-5   rounded-3xl dark:bg-zinc-900 dark:text-white '>
              <p className='font-bold  m-3'> 1. Custom Website Development</p>
              <ul className='list-disc ml-5 '><li className='mb-3'>What It Involves: Build fully custom, responsive websites using ReactJS for businesses, startups, or individuals. <br /></li>
                <li>Details:</li>
                <li className='ml-7'>Create single-page applications (SPAs) with smooth navigation using React Router. <br /></li>
                <li className='ml-7'>Use modern UI libraries like Material-UI, Tailwind CSS, or Chakra UI for fast and appealing designs <br /></li>
                <li className='ml-7 mb-3'>Ensure mobile responsiveness and cross-browser compatibility. <br /></li>
                <li className=''>Why Clients Want It: Businesses need fast, interactive websites to engage users and stand out online.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* section 2 */}
        <section>
          <div>
            <div className='bg-[#DFF2FE]   py-5 pl-5  container mx-auto rounded-3xl mt-5 dark:bg-zinc-900 '>
              <p className='font-bold  m-3'> 2. Front-End Development for Existing Projects</p>
              <ul className='list-disc ml-5 '><li className='mb-3'>What It Involves: Integrate ReactJS into existing websites or applications to enhance the front-end experience. <br /></li>
                <li>Details:</li>
                <li className='ml-7'>Refactor legacy code (e.g., jQuery or plain JavaScript) into React components. <br /></li>
                <li className='ml-7'>Connect React front-ends to existing backends (e.g., REST APIs or GraphQL).<br /></li>
                <li className='ml-7 mb-3'>Optimize performance by leveraging React’s Virtual DOM <br /></li>
                <li className=''>Why Clients Want It: Many companies have older systems they want to modernize without rebuilding everything.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* section 3 */}
        <section>
          <div>
            <div className='bg-[#DFF2FE]   py-5 pl-5 ] container mx-auto rounded-3xl mt-5 dark:bg-zinc-900 '>
              <p className='font-bold  m-3'> 3. Single-Page Application (SPA) Development</p>
              <ul className='list-disc ml-5 '><li className='mb-3'>What It Involves: Develop SPAs that load quickly and provide a seamless user experience without full page reloads. <br /></li>
                <li>Details:</li>
                <li className='ml-7'>Use state management tools like Redux or Context API for complex applications. <br /></li>
                <li className='ml-7'>Implement features like real-time updates (e.g., chat apps or dashboards) with WebSockets or APIs. <br /></li>
                <li className='ml-7 mb-3'>Add offline capabilities with Progressive Web App (PWA) techniques. <br /></li>
                <li className=''>Why Clients Want It: SPAs are popular for e-commerce, dashboards, and SaaS products due to their speed and interactivity.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* section 4 */}
        <section>
          <div>
            <div className='bg-[#DFF2FE]   py-5 pl-5  container mx-auto rounded-3xl mt-5 dark:bg-zinc-900 '>
              <p className='font-bold  m-3'> 4. UI/UX Design and Implementation</p>
              <ul className='list-disc ml-5 '><li className='mb-3'>What It Involves: Turn design mockups (e.g., from Figma or Adobe XD) into functional React components. <br /></li>
                <li>Details:</li>
                <li className='ml-7'>Build pixel-perfect, interactive interfaces with animations (e.g., using Framer Motion). <br /></li>
                <li className='ml-7'>Offer light/dark mode toggles or other user-friendly features. <br /></li>
                <li className='ml-7 mb-3'>Collaborate with designers or provide basic design suggestions if needed. <br /></li>
                <li className=''>Why Clients Want It: Clients often need developers who can bridge the gap between design and code.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* section 5 */}
        <section>
          <div>
            <div className='bg-[#DFF2FE]   py-5 pl-5  container mx-auto rounded-3xl mt-5 dark:bg-zinc-900 '>
              <p className='font-bold  m-3'> 5. API Integration and Data Management</p>
              <ul className='list-disc ml-5 '><li className='mb-3'>What It Involves: Connect React applications to APIs for dynamic content and functionality. <br /></li>
                <li>Details:</li>
                <li className='ml-7'>Integrate with RESTful APIs, GraphQL, or third-party services (e.g., Stripe, Firebase, or Google Maps). <br /></li>
                <li className='ml-7'>Handle authentication (e.g., JWT, OAuth) and user data securely. <br /></li>
                <li className='ml-7 mb-3'>Fetch and display real-time data efficiently. <br /></li>
                <li className=''>Why Clients Want It: Most modern apps rely on external data sources, from payment gateways to content management systems.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* section 6 */}
        <section className='mb-10'>
          <div>
            <div className='bg-[#DFF2FE]   py-5 pl-5  container mx-auto rounded-3xl mt-5 dark:bg-zinc-900 '>
              <p className='font-bold  m-3'>6. Maintenance and Optimizationt</p>
              <ul className='list-disc ml-5 '><li className='mb-3'>What It Involves: Provide ongoing support, bug fixes, and performance improvements for React-based projects. <br /></li>
                <li>Details:</li>
                <li className='ml-7'>Optimize load times with lazy loading, code splitting, or memoization. <br /></li>
                <li className='ml-7'>Update dependencies and ensure compatibility with new React versions. <br /></li>
                <li className='ml-7 mb-3'>Debug and resolve issues reported by clients or users. <br /></li>
                <li className=''>Why Clients Want It: Clients need reliable support to keep their applications running smoothly after launch.</li>
              </ul>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}

export default Services