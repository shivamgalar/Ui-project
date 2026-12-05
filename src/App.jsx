import React from 'react'
import Section1 from './components/Section1/Section1'

const App = () => {

  const users = [
    {
      img: 'https://plus.unsplash.com/premium_photo-1661583687357-f047d7f7b399?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: '"Understand your happiest customers, build stronger relationships, and discover what keeps them coming back. Turn customer satisfaction into long-term loyalty."',
       color:'Blue',
      tag: 'Satisfied Customers'
     
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661594430156-6d5973b67131?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: '"Discover customers whose needs are not fully met. Identify new opportunities, improve your services, and create experiences that make a real difference."',
      color:'seagreen',
      tag: 'Underserved Customers'
     
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661589915345-51d6f69f4b1c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: '"Connect with customers who have limited access to traditional financial services. Explore their needs and create more inclusive financial opportunities."',
       color:'orange',
      tag: 'Underbanked Customers'
    },
     {
      img: 'https://plus.unsplash.com/premium_photo-1682437317248-b8b00e36bb94?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: '"Identify people who are most likely to choose your products or services. Use customer insights to reach the right audience and drive meaningful growth."',
       color:'red',
      tag: 'Potential Customers'
    },
     {
      img: 'https://plus.unsplash.com/premium_photo-1661645312997-53c1204fae36?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: '"Recognize your most valuable customers and understand their preferences. Focus on building lasting relationships and delivering personalized experiences."',
       color:'black',
      tag: 'High-Value Customers'
    },
  ]
  return (
    <div>
      <Section1 users={users} />
    </div>
  )
}

export default App
