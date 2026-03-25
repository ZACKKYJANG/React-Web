import React from 'react'

function About() {
  return (
    <div className='dark:bg-zinc-800'>
      {/* section 1 */}
            <section className='text-center py-15 mt-15 mx-auto justifly-between dark:bg-zinc-900 dark:text-white '>
            <h3 className='font-bold text-6xl '>About React</h3>
            <p className='text-[33px] mt-3 mb-8'>The library for web and native <br /> user interfaces</p>
        </section>

        {/* section 2  */}
        <section className='bg-[#61DAFB] text-center py-20 mt-15 mx-auto dark:bg-zinc-900 dark:text-white'>
            <h3 className='font-bold text-4xl mb-5 '>What is ReactJS?</h3>
            <p>ReactJS (commonly referred to as React) is an open-source JavaScript library developed by Facebook in <br /> 
            2013. It’s designed for building user interfaces (UI), particularly for single-page applications (SPAs) where 
            <br /> fast and interactive experiences are essential. Unlike a full framework, React focuses solely on the "view" 
            <br /> layer of an application, giving developers flexibility to pair it with other tools or libraries</p>       
        </section>

        {/* section 3 */}
            <section className='text-center py-15 mt-5 mx-auto dark:bg-zinc-900 dark:text-white'>
            <h3 className='font-bold text-4xl mb-5 ]'>Purpose of ReactJS</h3>
            <p>TReact was created to simplify the process of building dynamic and reusable UI components. Its primary <br />
             goal is to make it easier to manage complex interfaces by breaking them into smaller, self-contained <br />
              pieces (components) that can update efficiently when data changes. It’s widely used for web <br />
               development and can also power mobile apps via React Native.</p>
        </section>

        {/* Section 4 */}
        <section className='text-center  container mx-auto dark:bg-zinc-800 dark:text-white mt-5'>
            <h3 className='font-bold text-4xl'>Key Features of ReactJS</h3>
            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 items-center justufy-items-center mt-10 items-stretch dark:bg-zinc-900 '>
                <div className='border border-5 border-sky-300 rounded-3xl p-10'>
                    <img className='mx-auto' src="/img/about/01-about-icon.png" alt="" />
                    <h4 className='font-bold text-lg my-5'>Component-Based Design</h4>
                    <p className='text-sm'>React allows developers to create<br/> 
                    reusable UI components (e.g., buttons,<br/> 
                     forms, or navigation bars) that can be<br/> 
                      combined to build complex interfaces.<br/> 
                       This modular approach improves code<br/> 
                        organization and scalability.</p>

                </div>
                <div className='border border-5 border-sky-300 rounded-3xl p-10 dark:bg-zinc-900 dark:text-white'>
                    <img className='mx-auto' src="/img/about/02-about-icon.png" alt="" />
                    <h4 className='font-bold text-lg my-5'>Virtual DOM </h4>
                    <p className='text-sm'>React uses a Virtual DOM to optimize<br/> 
                    performance. Instead of updating the<br/> 
                     entire webpage when something<br/> 
                      changes, it compares the Virtual DOM<br/> 
                       with the real DOM and updates only<br/> 
                        the necessary parts, making apps<br/>
                         faster and more efficient.</p>

                </div>
                <div className='border border-5 border-sky-300 rounded-3xl p-10 dark:bg-zinc-900 dark:text-white'>
                    <img className='mx-auto' src="/img/about/03-about-icon.png" alt="" />
                    <h4 className='font-bold text-lg my-5'>JSX (JavaScript XML)</h4>
                    <p className='text-sm'>React uses JSX, a syntax extension <br/> 
                    that lets you write HTML-like code<br/> 
                     within JavaScript. This makes it easie<br/> 
                      to visualize and build UI structures<br/> 
                      while leveraging JavaScript’s power.</p>

                </div>
                <div className='border border-5 border-sky-300 rounded-3xl p-10 dark:bg-zinc-900 dark:text-white'>
                    <img className='mx-auto' src="/img/about/04-about-icon.png" alt="" />
                    <h4 className='font-bold text-lg my-5'>Unidirectional Data Flow</h4>
                    <p className='text-sm'>Data in React flows in one direction <br/> 
                    (from parent to child components), <br/>    
                      making it predictable and easier to <br/> 
                       debug compared to two-way data<br/> 
                        binding.</p>

                </div>
                <div className='border border-5 border-sky-300 rounded-3xl p-10 dark:bg-zinc-900 dark:text-white'>
                    <img className='mx-auto' src="/img/about/05-about-icon.png" alt="" />
                    <h4 className='font-bold text-lg my-5'>State and Props</h4>
                    <p className='text-sm'>State: Manages dynamic data within a<br/> 
                    component. Props: Passes data from<br/> 
                     one component to another, keeping<br/> 
                      components reusable and<br/> 
                        independent.</p>

                </div>
                <div className='border border-5 border-sky-300 rounded-3xl p-10 dark:bg-zinc-900 dark:text-white'>
                    <img className='mx-auto' src="/img/about/06-about-icon.png" alt="" />
                    <h4 className='font-bold text-lg my-5'>Rich Ecosystem</h4>
                    <p className='text-sm'>React integrates seamlessly with tools <br/> 
                    like Redux (for state management),  <br/> 
                     React Router (for navigation), and <br/> 
                      frameworks like Next.js (for server-side <br/>  
                        rendering), enhancing its capabilities.</p>

                </div>
            </div>
        </section>

        <section className='bg-[#61DAFB] text-center py-15 mt-15  dark:bg-zinc-900 dark:text-white '>
            <h3 className='font-bold text-4xl '>Getting Started</h3>
            <p className='mb-5 mt-5'>To start with react, you need Node.js installed.<br />
            Then, create a new project using this command. </p>
            <img className='mx-auto' src="/img/react-install-command.png" alt="" />
        </section>

        {/* Section 5 */}
        <section className=' text-center py-15  dark:bg-zinc-800 dark:text-white '>
            <img className='mx-auto' src="/img/react-cta-logo.png" alt="" />
            <h3 className='font-bold text-4xl mb-5'>Welcome to the React community</h3>
            <p>You’re not alone. Two million developers from all over the world visit <br /> the React docs every month. React is something that people and <br /> teams can agree on.</p>
            <button className='bg-[#61DAFB] py-2 px-7 mt-10 text-sm rounded-full'> Get Start</button>
            
        </section>
    </div>
  )
}

export default About