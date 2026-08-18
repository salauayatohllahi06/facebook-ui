import React from "react";
import {
  FaFacebook,
  FaSearch,
  FaHome,
  FaUserFriends,
  FaBell,
  FaFacebookMessenger,
  FaVideo,
  FaStore,
  FaBookmark,
  FaUsers,
  FaCalendar,
  FaEllipsisH,
  FaPlus,
  FaImage,
  FaSmile,
  FaVideo as FaVideoCamera,
  FaTh
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";


function Home() {

  const navigate = useNavigate();

  return (

    <div className="min-h-screen bg-gray-100">

      {/* ================= NAVBAR ================= */}

      <nav className="h-16 bg-white border-b border-gray-200 flex items-center justify-between cursor-pointer px-4 sticky top-0 z-10">

        {/* LEFT */}

        <div className="flex items-center gap-3">

          <FaFacebook className="text-blue-600 cursor-pointer text-5xl" />

          <div className="bg-gray-100 rounded-full px-4 py-2 flex items-center gap-2 w-64">

            <FaSearch className="text-gray-500" />

            <input
              type="text"
              placeholder="Search Facebook"
              cursor-pointer
              className="bg-transparent outline-none w-full"
            />

          </div>

        </div>


        {/* MIDDLE */}

        <div className="hidden md:flex items-center gap-16">

          <FaHome className="text-blue-600 text-2xl cursor-pointer" />

          <FaVideo className="text-gray-500 text-2xl cursor-pointer" />

          <FaUserFriends className="text-gray-500 text-2xl cursor-pointer" />

          <FaUsers className="text-gray-500 text-2xl cursor-pointer" />

        </div>


        {/* RIGHT */}

        <div className="flex items-center gap-3">

          <button className="hidden md:block bg-gray-100 px-5 py-3 rounded-full font-semibold cursor-pointer">
            Find friends
          </button>

          <div className="bg-gray-100 p-3 rounded-full cursor-pointer">
            <FaTh />
          </div>

          <div className="bg-gray-100 p-3 rounded-full cursor-pointer">
            <FaFacebookMessenger />
          </div>

          <div className="bg-gray-100 p-3 rounded-full relative cursor-pointer">

            <FaBell />

            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full px-1">
              10
            </span>

          </div>

          <button
            onClick={() => navigate("/")}
            className="bg-gray-300 w-10 h-10 rounded-full cursor-pointer"
          >
            👤
          </button>

        </div>

      </nav>


      {/* ================= PAGE ================= */}

      <div className="flex">


        {/* ================= LEFT SIDEBAR ================= */}

        <aside className="hidden lg:block w-64 p-5">

          <div className="space-y-2">

            <div className="flex items-center gap-4 p-2 hover:bg-gray-200 rounded-lg cursor-pointer">

              <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center cursor-pointer">
                👤
              </div>

              <span className="font-semibold cursor-pointer">
                Salau Ayatollahhi
              </span>

            </div>


            <div className="flex items-center gap-4 p-2 hover:bg-gray-200 rounded-lg cursor-pointer">

              <span className="text-3xl cursor-pointer">🟣</span>

              <span>Meta AI</span>

            </div>


            <div className="flex items-center gap-4 p-2 hover:bg-gray-200 rounded-lg">

              <span className="text-3xl">👥</span>

              <span>Friends</span>

            </div>


            <div className="flex items-center gap-4 p-2 hover:bg-gray-200 rounded-lg">

              <span className="text-3xl">🕐</span>

              <span>Memories</span>

            </div>


            <div className="flex items-center gap-4 p-2 hover:bg-gray-200 rounded-lg">

              <span className="text-3xl">🔖</span>

              <span>Saved</span>

            </div>


            <div className="flex items-center gap-4 p-2 hover:bg-gray-200 rounded-lg">

              <FaUsers className="text-blue-500 text-2xl" />

              <span>Groups</span>

            </div>


            <div className="flex items-center gap-4 p-2 hover:bg-gray-200 rounded-lg">

              <span className="text-3xl">🎞️</span>

              <span>Reels</span>

            </div>


            <div className="flex items-center gap-4 p-2 hover:bg-gray-200 rounded-lg">

              <FaStore className="text-blue-500 text-2xl" />

              <span>Marketplace</span>

            </div>


            <div className="flex items-center gap-4 p-2 hover:bg-gray-200 rounded-lg">

              <span className="text-3xl">📰</span>

              <span>Feeds</span>

            </div>


            <div className="flex items-center gap-4 p-2 hover:bg-gray-200 rounded-lg">

              <FaCalendar className="text-red-500 text-2xl" />

              <span>Events</span>

            </div>


            <div className="flex items-center gap-4 p-2 hover:bg-gray-200 rounded-lg">

              <span className="text-3xl">📊</span>

              <span>Ads Manager</span>

            </div>


            <div className="flex items-center gap-4 p-2 hover:bg-gray-200 rounded-lg">

              <span className="bg-gray-300 rounded-full p-2">
                ↓
              </span>

              <span>See more</span>

            </div>

          </div>

        </aside>


        {/* ================= CENTER ================= */}

        <main className="w-full lg:max-w-2xl mx-auto p-4">


          {/* CREATE POST */}

          <div className="bg-white rounded-2xl p-4 shadow-sm">

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-xl">
                👤
              </div>


              <div className="bg-gray-100 rounded-full px-5 py-3 flex-1 text-gray-500">

                What's on your mind, Salau?

              </div>


              <FaVideoCamera className="text-red-500 text-2xl" />

              <FaImage className="text-green-500 text-2xl" />

              <FaSmile className="text-orange-500 text-2xl" />

            </div>

          </div>


          {/* CREATE STORY */}

          <div className="bg-white rounded-2xl p-5 mt-4 shadow-sm">

            <div className="flex items-center gap-4">

              <div className="bg-blue-50 text-blue-600 w-12 h-12 rounded-full flex items-center justify-center">

                <FaPlus className="text-xl" />

              </div>


              <div>

                <h3 className="font-semibold text-lg">
                  Create story
                </h3>

                <p className="text-gray-500">
                  Share a photo, video or write something
                </p>

              </div>

            </div>

          </div>


          {/* OTHER STEPS */}

          <div className="bg-white rounded-2xl p-5 mt-4 shadow-sm">

            <h2 className="text-xl font-semibold mb-5">
              Other steps you can take
            </h2>


            <div className="space-y-6">

              <div className="flex items-center gap-4">

                <span className="text-xl">
                  🕐
                </span>

                <span className="font-medium">
                  Snooze Sophia Campana for 30 days
                </span>

              </div>


              <div className="flex items-center gap-4">

                <span className="text-xl">
                  ⚠️
                </span>

                <span className="font-medium">
                  Report photo
                </span>

              </div>


              <div className="flex items-center gap-4">

                <span className="text-xl">
                  ↩️
                </span>

                <span className="font-medium">
                  Unhide post
                </span>

              </div>

            </div>

          </div>


          {/* WHY AREN'T YOU INTERESTED */}

          <div className="bg-white rounded-2xl p-5 mt-4 shadow-sm">

            <h2 className="text-xl font-semibold">
              Why aren't you interested?
            </h2>


            <div className="flex flex-wrap gap-2 mt-4">

              <button className="bg-gray-200 px-4 py-2 rounded-full">
                Doesn't match my interests
              </button>

              <button className="bg-gray-200 px-4 py-2 rounded-full">
                Scam
              </button>

              <button className="bg-gray-200 px-4 py-2 rounded-full">
                Sexual
              </button>

              <button className="bg-gray-200 px-4 py-2 rounded-full">
                Disturbing
              </button>

              <button className="bg-gray-200 px-4 py-2 rounded-full">
                I don't like the creator
              </button>

              <button className="bg-gray-200 px-4 py-2 rounded-full">
                Other
              </button>

            </div>


            <h2 className="text-xl font-semibold mt-8 mb-5">
              Other steps you can take
            </h2>


            <div className="space-y-6">

              <div className="flex items-center gap-4">

                <span className="text-xl">
                  ⚠️
                </span>

                <span className="font-medium">
                  Report post
                </span>

              </div>


              <div className="flex items-center gap-4">

                <span className="text-xl">
                  ↩️
                </span>

                <span className="font-medium">
                  Unhide post
                </span>

              </div>

            </div>

          </div>


        </main>


        {/* ================= RIGHT SIDEBAR ================= */}

        <aside className="hidden xl:block w-80 p-6">

          <h2 className="text-xl text-gray-500 mb-5">
            Group chats
          </h2>


          <div className="flex items-center gap-4">

            <div className="bg-gray-200 w-12 h-12 rounded-full flex items-center justify-center">

              <FaPlus />

            </div>

            <span className="font-semibold">
              Create group chat
            </span>

          </div>

        </aside>

      </div>


      {/* FLOATING BUTTON */}

      <button className="
        fixed
        bottom-5
        right-5
        bg-white
        shadow-lg
        w-14
        h-14
        rounded-full
        flex
        items-center
        justify-center
      ">

        ✏️

      </button>

    </div>

  );
}

export default Home;