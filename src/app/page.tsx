"use client"

import { useState } from "react"

export default function Page(){

const [status,setStatus]=useState("")

async function sendMessage(e:any){
e.preventDefault()

const form=new FormData(e.target)

const res=await fetch("/api/contact",{
method:"POST",
headers:{ "Content-Type":"application/json"},
body:JSON.stringify({
name:form.get("name"),
email:form.get("email"),
message:form.get("message")
})
})

if(res.ok){
setStatus("Message Sent Successfully")
e.target.reset()
}else{
setStatus("Error sending message")
}
}

return(

<div className="bg-slate-950 text-white">

{/* NAVBAR */}

<header className="sticky top-0 bg-black/80 backdrop-blur border-b border-gray-800 z-50">

<div className="max-w-7xl mx-auto flex justify-between items-center p-4">

<h1 className="text-yellow-400 font-bold text-2xl">
Allied Campus
</h1>

<nav className="flex gap-6 text-sm">

<a href="#home">Home</a>
<a href="#about">About</a>
<a href="#stats">Stats</a>
<a href="#courses">Courses</a>
<a href="#faculty">Faculty</a>
<a href="#events">Events</a>
<a href="#gallery">Gallery</a>
<a href="#students">Students</a>
<a href="#testimonials">Reviews</a>
<a href="#admissions">Admissions</a>
<a href="#contact">Contact</a>

</nav>

</div>

</header>

{/* HERO */}

<section id="home" className="py-40 text-center bg-gradient-to-b from-black to-slate-900">

<h1 className="text-6xl font-bold text-yellow-400">
Future Leaders Start Here
</h1>

<p className="mt-6 text-gray-400 max-w-2xl mx-auto">
Allied Campus provides world class education with modern technology and professional teachers.
</p>

<div className="mt-10 flex justify-center gap-6">

<button className="bg-yellow-400 text-black px-8 py-3 rounded-xl">
Admissions Open
</button>

<button className="border border-yellow-400 px-8 py-3 rounded-xl">
Explore School
</button>

</div>

</section>

{/* ABOUT */}

<section id="about" className="py-28 bg-slate-900">

<div className="max-w-6xl mx-auto text-center">

<h2 className="text-4xl text-yellow-400 font-bold">
About Allied Campus
</h2>

<p className="mt-6 text-gray-400">
We focus on academic excellence, character development and leadership.
</p>

</div>

</section>

{/* STATS */}

<section id="stats" className="py-24">

<div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">

<div>
<h3 className="text-4xl text-yellow-400 font-bold">1500+</h3>
<p>Students</p>
</div>

<div>
<h3 className="text-4xl text-yellow-400 font-bold">80+</h3>
<p>Teachers</p>
</div>

<div>
<h3 className="text-4xl text-yellow-400 font-bold">30+</h3>
<p>Classrooms</p>
</div>

<div>
<h3 className="text-4xl text-yellow-400 font-bold">25</h3>
<p>Awards</p>
</div>

</div>

</section>

{/* COURSES */}

<section id="courses" className="py-28 bg-slate-900">

<div className="max-w-7xl mx-auto">

<h2 className="text-4xl text-yellow-400 text-center font-bold mb-12">
Programs
</h2>

<div className="grid md:grid-cols-4 gap-6">

{["Playgroup","Primary","Middle","Matric"].map((c)=>(
<div key={c} className="bg-slate-800 p-6 rounded-xl text-center">
<h3 className="text-lg">{c}</h3>
<p className="text-gray-400 text-sm">Modern curriculum</p>
</div>
))}

</div>

</div>

</section>

{/* FACULTY */}

<section id="faculty" className="py-28">

<div className="max-w-7xl mx-auto">

<h2 className="text-4xl text-yellow-400 text-center font-bold mb-12">
Our Faculty
</h2>

<div className="grid md:grid-cols-4 gap-6">

{Array.from({length:8}).map((_,i)=>(
<div key={i} className="bg-slate-900 p-6 rounded-xl text-center">

<div className="h-24 w-24 bg-gray-700 rounded-full mx-auto mb-4"/>

<h3>Teacher {i+1}</h3>

<p className="text-gray-400 text-sm">
Subject Specialist
</p>

</div>
))}

</div>

</div>

</section>

{/* EVENTS */}

<section id="events" className="py-28 bg-slate-900">

<div className="max-w-6xl mx-auto">

<h2 className="text-4xl text-yellow-400 text-center font-bold mb-12">
School Events
</h2>

<div className="grid md:grid-cols-3 gap-6">

<div className="bg-slate-800 p-6 rounded-xl">
Science Fair
</div>

<div className="bg-slate-800 p-6 rounded-xl">
Sports Day
</div>

<div className="bg-slate-800 p-6 rounded-xl">
Annual Function
</div>

</div>

</div>

</section>

{/* GALLERY */}

<section id="gallery" className="py-28">

<div className="max-w-7xl mx-auto">

<h2 className="text-4xl text-yellow-400 text-center font-bold mb-12">
Gallery
</h2>

<div className="grid md:grid-cols-4 gap-4">

{Array.from({length:8}).map((_,i)=>(
<div key={i} className="h-40 bg-gray-700 rounded-xl"/>
))}

</div>

</div>

</section>

{/* STUDENTS */}

<section id="students" className="py-28 bg-slate-900">

<div className="max-w-6xl mx-auto text-center">

<h2 className="text-4xl text-yellow-400 font-bold mb-12">
Top Students
</h2>

<div className="grid md:grid-cols-3 gap-6">

{Array.from({length:6}).map((_,i)=>(
<div key={i} className="bg-slate-800 p-6 rounded-xl">
Topper Student {i+1}
</div>
))}

</div>

</div>

</section>

{/* TESTIMONIALS */}

<section id="testimonials" className="py-28">

<div className="max-w-6xl mx-auto text-center">

<h2 className="text-4xl text-yellow-400 font-bold mb-12">
Parents Reviews
</h2>

<div className="grid md:grid-cols-3 gap-6">

<div className="bg-slate-900 p-6 rounded-xl">
Great education system.
</div>

<div className="bg-slate-900 p-6 rounded-xl">
Professional teachers.
</div>

<div className="bg-slate-900 p-6 rounded-xl">
Best school environment.
</div>

</div>

</div>

</section>

{/* ADMISSIONS */}

<section id="admissions" className="py-28 bg-slate-900">

<div className="max-w-5xl mx-auto text-center">

<h2 className="text-4xl text-yellow-400 font-bold mb-6">
Admissions Open
</h2>

<p className="text-gray-400">
Apply now for new academic session.
</p>

<button className="mt-8 bg-yellow-400 text-black px-6 py-3 rounded-xl">
Apply Now
</button>

</div>

</section>

{/* CONTACT */}

<section id="contact" className="py-28">

<div className="max-w-xl mx-auto">

<h2 className="text-4xl text-yellow-400 text-center font-bold mb-10">
Contact Us
</h2>

<form onSubmit={sendMessage} className="space-y-4">

<input name="name" placeholder="Name"
className="w-full p-3 bg-slate-800 rounded"/>

<input name="email" placeholder="Email"
className="w-full p-3 bg-slate-800 rounded"/>

<textarea name="message"
placeholder="Message"
className="w-full p-3 bg-slate-800 rounded"/>

<button className="bg-yellow-400 text-black px-6 py-3 rounded-xl w-full">
Send Message
</button>

</form>

{status &&(
<p className="text-green-400 mt-4 text-center">
{status}
</p>
)}

</div>

</section>

{/* FOOTER */}

<footer className="bg-black py-10 text-center text-gray-400">

© 2026 Allied Campus

</footer>

</div>

)

}