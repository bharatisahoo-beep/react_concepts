import React from 'react'
import { FaInstagram, FaRegHeart } from 'react-icons/fa'
import { FiSearch } from 'react-icons/fi'
import { GoHomeFill } from 'react-icons/go'
import { IoMdAdd } from 'react-icons/io'
import { LuSquarePlay } from 'react-icons/lu'
import { MdOutlineExplore } from 'react-icons/md'
import { RiTelegram2Line } from 'react-icons/ri'
import { RxHamburgerMenu } from 'react-icons/rx'
import { AiOutlineApartment } from "react-icons/ai";

const Dashboard = () => {
  const stories = [
    { id: 1, 
      name: "mr_rana_ji", 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_4PNp1DtuehIgDLv3FI8ZR-t4wAoa393lOQ&s" 
    },
    { id: 2, 
      name: "dipti", 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_4PNp1DtuehIgDLv3FI8ZR-t4wAoa393lOQ&s" 

    },
    { id: 3, 
      name: "puspanjali", 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFPJEMUefSmb_NuOht-ji8udLmGDIWlO6aLQ&s" 

    },
    { id: 4, 
      name: "mr_biswa", 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_4PNp1DtuehIgDLv3FI8ZR-t4wAoa393lOQ&s" 

    },
    { id: 5, 
      name: "crazy_lead", 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_4PNp1DtuehIgDLv3FI8ZR-t4wAoa393lOQ&s" 

    },
  ];

  const suggestions = [
    { id: 1, 
      name: "Laxman Sahoo", 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_4PNp1DtuehIgDLv3FI8ZR-t4wAoa393lOQ&s" 

    },
    { id: 2, name: "Gobinda Ojha", 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_4PNp1DtuehIgDLv3FI8ZR-t4wAoa393lOQ&s" 

    },
    { id: 3, 
      name: "Mandakini sha", 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFPJEMUefSmb_NuOht-ji8udLmGDIWlO6aLQ&s" 

    },
  ];

  return (
    <div className="flex min-h-screen">
      <div className="group hidden md:flex flex-col items-center w-20 hover:w-64 p-6 transition-all duration-300">
        <div className="space-y-6 pt-0 text-lg">
          <div className="flex items-center gap-4 cursor-pointer"><FaInstagram size={23}/><span className='hidden group-hover:inline'>Instagram</span></div>
          <div className="flex items-center gap-4 cursor-pointer font-extrabold"><GoHomeFill size={23}/><span className='hidden group-hover:inline'>Home</span></div>
          <div className="flex items-center gap-4 cursor-pointer"><LuSquarePlay size={23}/><span className='hidden group-hover:inline'>Reels</span></div>
          <div className="flex items-center gap-4 cursor-pointer"><RiTelegram2Line size={23}/><span className='hidden group-hover:inline'> Messages</span></div>
          <div className="flex items-center gap-4 cursor-pointer"><FiSearch size={23}/><span className='hidden group-hover:inline'> Search</span></div>
          <div className="flex items-center gap-4 cursor-pointer"><MdOutlineExplore size={23}/> <span className='hidden group-hover:inline'>Explore</span></div>
          <div className="flex items-center gap-4 cursor-pointer"><FaRegHeart size={23}/><span className='hidden group-hover:inline'> Notifications</span></div>
          <div className="flex items-center gap-4 cursor-pointer"><IoMdAdd size={23}/> <span className='hidden group-hover:inline'>Create</span></div>
          <div className="flex items-center gap-4 cursor-pointer"><img
                src="https://cdn.pixabay.com/photo/2018/02/09/23/17/rose-3142660_1280.jpg"
                className="w-6 h-6 object-cover rounded-full"
              /></div>
          <div className="flex items-center gap-4 cursor-pointer"><RxHamburgerMenu size={23}/><span className='hidden group-hover:inline'> More</span></div>
          <div className="flex items-center gap-4 cursor-pointer"><AiOutlineApartment size={23}/><span className='hidden group-hover:inline'>Also from meta</span></div>
        </div>
      </div>
      <div className="flex-1 flex justify-center">
        <div className="w-auto max-w-xl mt-6 px-4">
          <div className=" p-4 rounded-lg  overflow-x-auto">
            <div className="flex gap-4">
              {stories.map((story) => (
                <div key={story.id} className="text-center">
                  <img
                    src={story.img}
                    alt=""
                    className="w-20 h-20 rounded-full object-cover border-2 border-pink-500 p-1"
                  />
                  <p className="text-xs mt-1">{story.name}</p>
                </div>
              ))}
            </div>
          </div>
          <div className=" rounded-lg ">
            <div className="flex items-center gap-3 p-4">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFQRd8wNJiR7hCYYyK9-B9FzZjm3YXWxe7bA&s"
                className="w-10 h-10 rounded-full"
              />
              <span className="font-semibold">babyyyy_07</span>
            </div>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_4PNp1DtuehIgDLv3FI8ZR-t4wAoa393lOQ&s"
              className="w-full object-cover rounded-lg"
            />
            <div className="p-4">
              <p className="font-semibold">1,245 likes</p>
              <p>
                <span className="font-semibold">babyyyy_07</span> Beautiful day 🌿
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden lg:block w-80 p-6 relative">
        <div className="flex absolute items-center gap-3 mb-6 right-11">
          <img
            src="https://cdn.pixabay.com/photo/2018/02/09/23/17/rose-3142660_1280.jpg"
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold">r_a_b_i_1999</p>
            <p className="text-gray-500 text-sm">Rabi Kumar</p>
          </div>
          <button className="text-blue-500 text-sm font-semibold cursor-pointer hover:underline pl-18">
              Switch
          </button>
        </div>
        <div className='w-auto flex flex-col pt-20 absolute items-start gap-3 mb-6 right-11'>
          <h2 className="w-auto flex font-semibold mb-4 text-black-500">
          Suggested for you <h6 className='pl-23 text-sm'>See All</h6>
        </h2>
        {suggestions.map((user) => (
          <div key={user.id} className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <img
                src={user.img}
                className="w-10 h-10 object-cover rounded-full"
              />
              <span>{user.name}</span>
            </div>
            <button className="text-blue-500 text-sm font-semibold pl-18 cursor-pointer">
              Follow
            </button>
          </div>
        ))}
        </div>
        <div className="absolute bottom-2/3 top-1/3 right-9">
          <button className="h-14 px-6 flex items-center justify-center gap-2 rounded-full bg-white shadow-gray-700 shadow-md cursor-pointer">
            <RiTelegram2Line size={30} />
            <h2 className="font-medium">Messages</h2>
          </button>
        </div>
      </div>
    </div>
  );
}
export default Dashboard