import FetchFromBackend from "@/lib/fetch";

export default function CreateComment({ postId }) {
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const form = new FormData(e.target);
      const response = await FetchFromBackend(`/post/${postId}`, {
        method: "POST",
        credentials: "include",
        headers: {},
        body: form,
      });
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
    } catch (error) {
      console.error("Error submitting the form:", error);
    }
  };
  return (
    <div className="flex flex-col w-full">
      <form
        id="CreateComment"
        className="card flex flex-col justify-center gap-1 p-6"
        onSubmit={handleSubmit}
      >
        <label
          htmlFor="commentBody"
          className="mb-1 text-sm font-semibold text-slate-600"
        >
          {" "}
          Comment
        </label>
        <textarea
          id="commentBody"
          name="commentBody"
          placeholder="Enter comment body"
          className="input mb-4"
        ></textarea>
        <label
          htmlFor="image"
          className="mb-1 text-sm font-semibold text-slate-600"
        >
          Upload Image
        </label>
        <input
          type="file"
          id="image"
          name="image"
          className="mb-4 w-full rounded-xl border border-dashed border-brdr bg-secondary/50 p-3"
        />
        <button
          type="submit"
          className="btn-primary w-full py-2.5"
        >
          Create Comment
        </button>
      </form>
    </div>
  );
}
