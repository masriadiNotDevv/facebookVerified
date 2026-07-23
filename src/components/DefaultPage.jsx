import { useEffect, useState } from "react";
import profileUrl from "../a.jpg";
const VerifiedBadge = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        x="0px"
        y="0px"
        width="32"
        height="32"
        viewBox="0 0 48 48"
    >
        <polygon
            fill="#1175e1"
            points="29.62,3 33.053,8.308 39.367,8.624 39.686,14.937 44.997,18.367 42.116,23.995 45,29.62 39.692,33.053 39.376,39.367 33.063,39.686 29.633,44.997 24.005,42.116 18.38,45 14.947,39.692 8.633,39.376 8.314,33.063 3.003,29.633 5.884,24.005 3,18.38 8.308,14.947 8.624,8.633 14.937,8.314 18.367,3.003 23.995,5.884"
        ></polygon>
        <polygon
            fill="#fff"
            points="21.396,31.255 14.899,24.76 17.021,22.639 21.428,27.046 30.996,17.772 33.084,19.926"
        ></polygon>
    </svg>
);
const Facebook = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        x="0px"
        y="0px"
        width="130"
        height="130"
        viewBox="0,0,256,256"
    >
        <g fill="#004cff" stroke="none">
            <g transform="scale(8.53333,8.53333)">
                <path d="M15,3c-6.627,0 -12,5.373 -12,12c0,6.016 4.432,10.984 10.206,11.852v-8.672h-2.969v-3.154h2.969v-2.099c0,-3.475 1.693,-5 4.581,-5c1.383,0 2.115,0.103 2.461,0.149v2.753h-1.97c-1.226,0 -1.654,1.163 -1.654,2.473v1.724h3.593l-0.487,3.154h-3.106v8.697c5.857,-0.794 10.376,-5.802 10.376,-11.877c0,-6.627 -5.373,-12 -12,-12z"></path>
            </g>
        </g>
    </svg>
);
function DefaultPage({onHide}) {
  function hide() {
    onHide(false)
  }
    return (
        <>
            <div className="w-full shadow-2xl shadow-gray-300 rounded-2xl mt-12 flex flex-col items-center p-8  bg-white">
                <Facebook />
                <h1 className="text-[19px] text-gray-700 font-semibold ">
                    Facebook meta
                </h1>

                <h1 className="text-[15px] mt-4 font-semibold">
                    SELAMAT DATANG
                </h1>
                <h1 className="text-[13px] text-gray-700 text-center">
                    Akun anda terverifikasi sebagai pengguna konten kreator meta
                    facebook dan dapatkan lencana verifikasi facebook secara
                    gratis{" "}
                </h1>
                <div className="flex gap-2 items-center p-4 mt-4 bg-gray-200  rounded-2xl">
                    <img
                        src={profileUrl}
                        className="h-14 w-14 rounded-full"
                    ></img>
                    <h1 className="text-[18px]">Rosmini</h1>
                    <VerifiedBadge />
                </div>
                <button onClick={hide}className="bg-blue-500 text-[12px] mt-2  h-12 w-40 rounded-2xl text-white">
                    ambil secara gratis
                </button>
            </div>
        </>
    );
}

export default DefaultPage;
