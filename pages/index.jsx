import React from 'react'
import Head from 'next/head'
import Link from 'next/link'


const Home = () => {
  return (
    <div>
      <Head>
          <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
      </Head>
      <i class="fa-solid fa-heart" ></i>
      Salom Home Page
<br />


<Link href="/about">About Page</Link>
<Link href="/Contact">Contact</Link>
    </div>
  )
}

export default Home
 