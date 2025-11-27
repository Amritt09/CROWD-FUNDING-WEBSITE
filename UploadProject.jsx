import { useState } from "react";
import "./UploadProject.css";
// import Navbar from "../components/Navbar";

export default function UploadProject() {
  const [step, setStep] = useState(1);
  const [banner, setBanner] = useState(null);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [goal, setGoal] = useState("");

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);


  const progress = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <>
     {/* <Navbar /> */}

    {/* <div className="hero fade"> */}
      {/* <h1>Create Your Fundraiser</h1>
      <p>Follow the steps below to set up your campaign.</p> */}
    {/* </div> */}

    {/* rest of your code continues */}
  
      {/* HERO */}
      <div className="hero fade">
        <h1>Create Your Fundraiser</h1>
        <p>Follow the steps below to set up your campaign.</p>
      </div>

     
      <div className="progress-wrapper fade">
        <div className={`step-circle ${step === 1 ? "step-active" : ""}`}>1</div>
        <div className={`step-circle ${step === 2 ? "step-active" : ""}`}>2</div>
        <div className={`step-circle ${step === 3 ? "step-active" : ""}`}>3</div>
      </div>

      {/* PROGRESS BAR */}
      <div className="progress-bar-wrapper fade">
        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="page-wrapper fade">

        {/* LEFT SIDE FORM */}
        <div className="form-card slide">

          {/* STEP 1 */}
          {step === 1 && (
            <>
              <h2>Basic Details</h2>

              <div className="form-group">
                <input
                  className="form-input"
                  placeholder=" "
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <label className="label">Fundraiser Title</label>
              </div>

              <div className="form-group">
                <input
                  className="form-input"
                  placeholder=" "
                  type="text"
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                />
                <label className="label">Short Summary</label>
              </div>

              <div className="form-group">
                <select className="form-input">
                  <option>Medical</option>
                  <option>Education</option>
                  <option>Emergency</option>
                  <option>Community</option>
                </select>
                <label className="label">Category</label>
              </div>

              <button className="btn" onClick={nextStep}>Next →</button>
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <>
              <h2>Your Story</h2>

              <div className="form-group">
                <textarea
                  className="form-input"
                  placeholder=" "
                  style={{ minHeight: "150px" }}
                ></textarea>
                <label className="label">Describe Your Campaign</label>
              </div>

              <button className="btn" onClick={prevStep}>← Back</button>
              <button className="btn" onClick={nextStep}>Next →</button>
            </>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <>
              <h2>Cover Photo & Goal</h2>

              <div className="form-group">
                <input
                  className="form-input"
                  placeholder=" "
                  type="number"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                />
                <label className="label">Goal Amount (₹)</label>
              </div>

              <div className="form-group">
                <input
                  className="form-input"
                  type="file"
                  onChange={(e) =>
                    setBanner(URL.createObjectURL(e.target.files[0]))
                  }
                />
              </div>

              {banner && (
                <img src={banner} className="banner-preview fade" />
              )}

              <button className="btn" onClick={prevStep}>← Back</button>
              <button className="btn">Publish Fundraiser</button>
            </>
          )}

        </div>

        {/* RIGHT SIDEBAR (LIVE PREVIEW) */}
        <div className="sidebar fade">
          <h3 className="sidebar-title">Live Campaign Preview</h3>

          <div className="preview-card">
            {banner ? (
              <img src={banner} className="preview-image" />
            ) : (
              <div className="preview-placeholder">No Image Selected</div>
            )}

            <h4 className="preview-title">{title || "Your Title Here"}</h4>
            <p className="preview-summary">
              {summary || "Your short summary will appear here."}
            </p>

            <p className="preview-goal">
              <strong>Goal:</strong> {goal ? `₹${goal}` : "Not set"}
            </p>
          </div>
        </div>

      </div>
    </>
  );
}
