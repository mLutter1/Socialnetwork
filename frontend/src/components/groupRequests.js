"use client";
import { useEffect, useState } from "react";
import Popup from "@/components/popup";
import UpdateMembership from "@/lib/updateMembership";
import Link from "next/link";

const GroupRequests = ({ requests, onAcceptOrReject }) => {
  const [loggedInUsername, setLoggedInUsername] = useState(
    localStorage.getItem("user")
  );

  async function handleRequestsStatus(request, status) {
    console.log(request, status, loggedInUsername);

    try {
      const resultStatus = UpdateMembership(
        request.id,
        request.title,
        loggedInUsername,
        status
      );

      onAcceptOrReject(request, status);
    } catch (error) {
      console.error(`Error updating status ${status}:`, error);
    }
  }

  // FUNCTIONS TO CONTROL POPUP MESSAGE -------------------------------------

  const [popupData, setPopupData] = useState({
    show: false,
    isError: false,
    message: "",
    time: 3000,
  });
  function showPopup(isError, message, time = 3000) {
    setPopupData({ show: true, isError, message, time });
  }
  function handlePopupClose() {
    setPopupData((prev) => ({ ...prev, show: false }));
  }

  return (
    <div className="bg-amber-50 border border-amber-200 p-4 mb-4 rounded-xl">
      <h2 className="section-title mb-3">
        You have received join group requests:
      </h2>
      <div>
        {requests.length !== 0 && (
          <ul className="list-disc pl-5 marker:text-txtColor">
            {requests.map((request) => (
              <li className="text-muted mb-2" key={request.username}>
                <Link
                  href={`/profile/${request.username}`}
                  className="link mr-1"
                >
                  {request.username}
                </Link>
                {"sent join request for "}
                <Link
                  href={`/group/${request.title}`}
                  className="link mr-4"
                >
                  {request.title}
                </Link>
                <button
                  onClick={() => handleRequestsStatus(request, "approve")}
                  className="btn-primary !py-1 mr-2"
                >
                  Accept
                </button>
                <button
                  onClick={() => handleRequestsStatus(request, "reject")}
                  className="btn-danger !py-1"
                >
                  Reject
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      {/* Popup Message */}
      {popupData.show && (
        <Popup
          isError={popupData.isError}
          message={popupData.message}
          time={popupData.time}
          onClose={handlePopupClose}
        />
      )}{" "}
    </div>
  );
};

export default GroupRequests;
