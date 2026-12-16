import { useState } from "react";
import FetchFromBackend from "@/lib/fetch";

const ProfilePrivacyToggle = ({ initialPublicStatus, username }) => {
  const [isPublic, setIsPublic] = useState(initialPublicStatus);
  const [popupMessage, setPopupMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleToggle = async () => {
    const newPublicStatus = !isPublic;

    console.log("wasPublic", isPublic);
    console.log("newPublicStatus", newPublicStatus);

    try {
      const formData = new FormData();
      formData.append("username", username);
      formData.append("privacy", newPublicStatus);

      const response = await FetchFromBackend(`/privacy`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        console.error("Failed to update profile privacy.");
        return;
      }

      setIsPublic(newPublicStatus);

      // Set the popup message
      const message = newPublicStatus
        ? "Now Anyone can see your profile."
        : "Now only your followers can see your profile.";
      setPopupMessage(message);
      setShowPopup(true);

      // Hide the message after 3 seconds
      setTimeout(() => {
        setShowPopup(false);
      }, 3000);
    } catch (error) {
      console.error("Error updating profile privacy:", error);
    }
  };

  return (
    <div className="rounded-xl border border-brdr bg-secondary/60 p-4">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium">
          Public profile
          <span className="block text-xs font-normal text-muted">Anyone can see your posts and info</span>
        </span>

        <div
          onClick={handleToggle}
          className={`relative inline-flex items-center cursor-pointer w-14 h-8 rounded-full transition-colors ${
            isPublic ? "bg-accent" : "bg-slate-300"
          }`}
        >
          <span
            className={`inline-block w-6 h-6 bg-white rounded-full transform transition-transform duration-300 ${
              isPublic ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </div>

        {showPopup && (
          <div className="fixed bottom-6 left-6 z-50 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900 shadow-lift">
            {popupMessage}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePrivacyToggle;
