import React from 'react'
import Card from './Card'

const App = () => {

const employees = [
  {
    img: "https://picsum.photos/200?random=1",
    name: "Amit Sharma",
    location: "Rampur, Delhi, India",
    post: "System Engineer"
  },
  {
    img: "https://picsum.photos/200?random=2",
    name: "Rahul Verma",
    location: "Agra, India",
    post: "Software Engineer"
  },
  {
    img: "https://picsum.photos/200?random=3",
    name: "Neha Patil",
    location: "Pune, India",
    post: "Frontend Developer"
  },
  {
    img: "https://picsum.photos/200?random=4",
    name: "Sneha Kulkarni",
    location: "Pune, India",
    post: "Backend Developer"
  },
  {
    img: "https://picsum.photos/200?random=5",
    name: "Vikas Yadav",
    location: "Gurgaon, India",
    post: "Full Stack Developer"
  },
  {
    img: "https://picsum.photos/200?random=6",
    name: "Priya Singh",
    location: "Patna, India",
    post: "DevOps Engineer"
  },
  {
    img: "https://picsum.photos/200?random=7",
    name: "Ankit Mishra",
    location: "Varanasi, India",
    post: "Cloud Engineer"
  },
  {
    img: "https://picsum.photos/200?random=8",
    name: "Rohit Mehta",
    location: "Ahmedabad, India",
    post: "QA Engineer"
  },
  {
    img: "https://picsum.photos/200?random=9",
    name: "Kunal Joshi",
    location: "Mumbai, India",
    post: "Data Engineer"
  },
  {
    img: "https://picsum.photos/200?random=10",
    name: "Pooja Nair",
    location: "Kochi, India",
    post: "UI/UX Designer"
  }
];


  return (
    <>
      {employees.map((elem) => (
        <Card name={elem.name}
          location={elem.location}
          post={elem.post}
          url={elem.img} />
      ))}
    </>

  )
}

export default App