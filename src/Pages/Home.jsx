import React from 'react'

function Home() {
  return (
    <div className='dark:bg-zinc-800 dark:text-white'>
        {/* Section 1 */}
        <section>
            <div className='flex flex-col md:flex-row  items-center justify-between container mx-auto'>
                {/* ข้อความฝั่งซ้าย */}
                <div className='pl-15'>
                    <h1 className='text-6xl font-bold'>React</h1>
                    <p className='text-2xl mt-3 mb-8 px-2 ' >The library for web and native <br/> user interfaces </p>
                    <button className='bg-[#61DAFB] py-2 px-7 text-sm rounded-full'> Get Start</button>
                </div>
                {/* รูปภาพฝั่งขวา */}
                <div >
                    <img src="/img/react-big-logo.png" alt="" />

                </div>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 container mx-auto items-center justify-items-center mt-5 '>
                <img src="/img/clients/01-client-logo.png" alt="" width={60} />
                <img src="/img/clients/02-client-logo.png" alt="" width={60} />
                <img src="/img/clients/03-client-logo.png" alt="" width={60} />
                <img src="/img/clients/04-client-logo.png" alt="" width={60} />
                <img src="/img/clients/05-client-logo.png" alt="" width={60} />
                <img src="/img/clients/06-client-logo.png" alt="" width={60} />

            </div>

        </section>

        {/* Section 2 */}
        <section className='bg-[#61DAFB] text-center py-15 mt-15 dark:bg-zinc-900  '>
            <h3 className='font-bold text-4xl py-10'>Create user interfaces from components</h3>
            <p>React lets you build user interfaces out of individual pieces called components. <br />
             Create your own React components. like Thumbnail, LikeButton, and Video. Then <br /> 
              combine them into entire screens, pages, and apps.</p>
            <img className='mx-auto' src="/img/editor.png" alt="" />
        </section>

        {/* Section 3 */}
        <section className='text-center py-15 container  mx-auto'>
            <h3 className='font-bold text-4xl'>Why we should use ReactJS for website or <br/> application development</h3>
            <div className='grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3  gap-5 items-center  mt-10 items-stretch'>
                <div className='border border-5 border-sky-300 rounded-3xl p-10 dark:bg-zinc-900'>
                    <img className='mx-auto' src="/img/home/01-home-icon.png" alt="" />
                    <h4 className='font-bold text-lg my-5'>Component-Based Architecture</h4>
                    <p className='text-sm'>ReactJS uses a component-based<br/> 
                    approach, breaking the UI into reusable<br/> 
                     components. This makes the code<br/> 
                      organized, easy to read, and simple to<br/> 
                       maintain. For example, you can create a<br/> 
                        Navbar or Button and reuse it across<br/>
                         multiple pages.</p>

                </div>
                <div className='border border-5 border-sky-300 rounded-3xl p-10 dark:bg-zinc-900'>
                    <img className='mx-auto' src="/img/home/02-home-icon.png" alt="" />
                    <h4 className='font-bold text-lg my-5'>Virtual DOM for High Performance</h4>
                    <p className='text-sm'>React utilizes a Virtual DOM, a<br/> 
                    lightweight copy of the real DOM. When<br/> 
                     data changes, React calculates only the<br/> 
                      parts that need updating (diffing) and<br/> 
                       applies those changes efficiently to the<br/> 
                        real DOM, resulting in faster rendering<br/>
                         compared to direct DOM manipulation.</p>

                </div>
                <div className='border border-5 border-sky-300 rounded-3xl p-10 dark:bg-zinc-900'>
                    <img className='mx-auto' src="/img/home/03-home-icon.png" alt="" />
                    <h4 className='font-bold text-lg my-5'>Flexible State Management</h4>
                    <p className='text-sm'>React provides tools like useState and <br/> 
                    useReducer for managing state at the<br/> 
                     component level. It also supports<br/> 
                      Context API or Redux for larger projects<br/> 
                       enabling smooth data sharing between<br/> 
                        components.</p>

                </div>
                <div className='border border-5 border-sky-300 rounded-3xl p-10 dark:bg-zinc-900'>
                    <img className='mx-auto' src="/img/home/04-home-icon.png" alt="" />
                    <h4 className='font-bold text-lg my-5'>Strong Community and Ecosystem</h4>
                    <p className='text-sm'>React has a large developer community <br/> 
                    and a rich ecosystem of libraries and<br/> 
                     tools, such as React Router, Material-U<br/>   
                      or Tailwind CSS, which accelerate <br/> 
                       development. Plus, there’s extensive<br/> 
                        documentation and online tutorials <br/>
                         available.</p>

                </div>
                <div className='border border-5 border-sky-300 rounded-3xl p-10 dark:bg-zinc-900'>
                    <img className='mx-auto' src="/img/home/05-home-icon.png" alt="" />
                    <h4 className='font-bold text-lg my-5'>SEO-Friendly with Server-Side Rendering (SSR)</h4>
                    <p className='text-sm'>React supports Server-Side Rendering<br/> 
                    (e.g., via Next.js), making it possible to <br/> 
                     optimize React-based websites for SEO<br/> 
                      This helps search engines index content<br/> 
                        more effectively</p>

                </div>
                <div className='border border-5 border-sky-300 rounded-3xl p-10 dark:bg-zinc-900'>
                    <img className='mx-auto' src="/img/home/06-home-icon.png" alt="" />
                    <h4 className='font-bold text-lg my-5'>Popularity and Job Market Opportunities</h4>
                    <p className='text-sm'>ReactJS is used by leading companies <br/> 
                    like Facebook, Netflix, and Airbnb, <br/> 
                     proving its reliability. Developers skilled <br/> 
                      in React are in high demand, and many<br/> 
                       companies choose React for new<br/> 
                        projects.</p>

                </div>
            </div>
        </section>

        {/* section 4  */}

        <section className='bg-[#61DAFB] text-center py-15 mt-15 dark:bg-zinc-900 '>
            <h3 className='font-bold text-4xl mb-5'>Use the best from every platform</h3>
            <p>People love web and native apps for different reasons. React lets you build both web apps and <br />
             native apps using the same skills. It leans upon each platform’s unique strengths to let your <br />
              interfaces feel just right on every platform.</p>
        </section>

        {/* Section 5 */}
        <section className=' text-center py-15   '>
            <img className='mx-auto' src="/img/react-cta-logo.png" alt="" />
            <h3 className='font-bold text-4xl mb-5'>Welcome to the React community</h3>
            <p>You’re not alone. Two million developers from all over the world visit <br /> the React docs every month. React is something that people and <br /> teams can agree on.</p>
            <button className='bg-[#61DAFB] py-2 px-7 mt-10 text-sm rounded-full'> Get Start</button>
            
        </section>
    </div>
  )
}

export default Home