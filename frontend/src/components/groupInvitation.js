"use client";
import { useEffect, useState } from "react";
import Popup from "@/components/popup";
import UpdateMembership from "@/lib/updateMembership";
import Link from "next/link";

const GroupInvitation = ({ invitations, onAcceptOrReject }) => {
  const [loggedInUsername, setLoggedInUsername] = useState(
    localStorage.getItem("user")
  );

  async function handleInvitationStatus(invitation, status) {
    try {
      const resultStatus = UpdateMembership(
        invitation.id,
        invitation.title,
        loggedInUsername,
        status
      );
      console.log(invitation);

      onAcceptOrReject(invitation.title, status);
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
        You have received group invitations:
      </h2>
      <div>
        {invitations.length !== 0 && (
          <ul className="list-disc pl-5 marker:text-txtColor">
            {invitations.map((invitation) => (
              <li className="text-muted mb-2" key={invitation.title}>
                <Link
                  href={`/group/${invitation.title}`}
                  className="link mr-4"
                >
                  {invitation.title}
                </Link>
                <button
                  onClick={() => handleInvitationStatus(invitation, "approve")}
                  className="btn-primary !py-1 mr-2"
                >
                  Accept
                </button>
                <button
                  onClick={() => handleInvitationStatus(invitation, "reject")}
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

export default GroupInvitation;
