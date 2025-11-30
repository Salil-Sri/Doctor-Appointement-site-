import React, { use, useContext } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import RealtedDoctors from "../components/RealtedDoctors";

const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THRU", "FRI", "SAT"];

const Appointement = () => {
  const { docid } = useParams();
  const { doctors, currencySymbol } = useContext(AppContext);
  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");

  const fetchDocInfo = async () => {
    const docInfo = doctors.find((doc) => doc._id === docid);
    setDocInfo(docInfo);
    console.log(docInfo);
  };

  const getAvailableSlot = async () => {
    setDocSlots([]);

    //Getting Current date
    let today = new Date();
    for (let i = 0; i < 7; i++) {
      //getting date with index
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      // Setting and time of the Date with index
      let endTime = new Date();
      endTime.setDate(today.getDate() + i);
      endTime.setHours(21, 0, 0, 0);

      //Setting hours
      if (today.getDate() == currentDate.getDate()) {
        currentDate.setHours(
          currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10
        );
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }
      let timeSlots = [];
      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        timeSlots.push({
          datetime: new Date(currentDate),
          time: formattedTime,
        });

        // Increment time by 30 minutes
        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }
      setDocSlots((prev) => [...prev, timeSlots]);
    }
  };

  useEffect(() => {
    fetchDocInfo();
  }, [doctors, docid]);

  useEffect(() => {
    getAvailableSlot();
  }, [docInfo]);

  useEffect(() => {
    console.log(docSlots);
  }, [docSlots]);

  if (!docInfo) {
    return <p>Loading doctor information...</p>;
  }

  return (
    <div>
      {/* Doctors Details */}
      <div className="flex flex-col gap-4 sm:flex-row ">
        <div>
          <img
            className="bg-[#5F6FFF] w-full sm:max-w-72 rounded-lg"
            src={docInfo.image}
            alt="Doctor"
          />
        </div>

        <div className="flex-1 border border-gray-600 rounded-lg p-8 py-7 bg-gray-100 sm:mx-0 mx-2 ">
          {/* Display doctor details if docInfo is available */}

          <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
            {docInfo.name} <img src={assets.verified_icon} className="w-5" />
          </p>

          <div className="flex items-center gap-2 text-sm mt-1 text-gray-600">
            <p>
              {docInfo.degree} - {docInfo.speciality}
            </p>
            <button className="py-0.5 px-2 border text-xs rounded-full">
              {docInfo.experience}
            </button>
          </div>

          {/*About text */}
          <div>
            <p className="flex items-center gap-1 text-sm font-medium text-gray-900 mt-3">
              About <img src={assets.info_icon} alt="" />
            </p>
            <p className="text-sm text-gray-900 max-w-[700px] mt-1 ">
              {docInfo.about}
            </p>
          </div>
          <p className="font-medium mt-4">
            Appointement Fee:{" "}
            <span>
              {docInfo.fees}
              {currencySymbol}
            </span>
          </p>
        </div>
      </div>

      {/* Booking Slots */}
      <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700 ">
        <p>Booking Slots</p>
        <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
          {docSlots.length &&
            docSlots.map((item, index) => (
              <div
                onClick={() => setSlotIndex(index)}
                className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${
                  slotIndex === index
                    ? " bg-[#5F6FFF] text-white"
                    : "border border-gray-200"
                } `}
                key={index}
              >
                <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                <p>{item[0] && item[0].datetime.getDate()}</p>
              </div>
            ))}
        </div>
        <div className="flex items-center gap-3 w-full overflow-x-scroll mt-4">
          {docSlots.length &&
            docSlots[slotIndex].map((item, index) => (
              <p onClick={()=>setSlotTime(item.time)} className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time ===  slotTime ? 'bg-[#5F6FFF] text-white' : 'text-gray-400 border  border-gray-300'}`} key={index}>{item.time.toLowerCase()}</p>
            ))}
        </div>
        <button className="bg-[#5F6FFF] text-white text-sm font-light px-14 py-3  rounded-full my-6">Book an Appointement</button>
      </div>
      {/*Listing realted Doctors*/ }
      <RealtedDoctors  docid={docid} speciality={docInfo.speciality}/>
    </div>
  );
};

export default Appointement;
