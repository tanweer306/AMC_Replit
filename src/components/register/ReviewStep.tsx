import React, { useState } from "react";
import { RegistrationData, AMCCompany } from "@/types";

interface Props {
  data: RegistrationData;
  updateData: (updates: Partial<RegistrationData>) => void;
  selectedCompanies: AMCCompany[];
}

export default function ReviewStep({
  data,
  updateData,
  selectedCompanies
}: Props) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCompanyToggle = (companyId: string) => {
    const currentSelected = data.selectedCompanyIds || [];
    const updatedSelected = currentSelected.includes(companyId) ?
    currentSelected.filter((id) => id !== companyId) :
    [...currentSelected, companyId];
    updateData({ selectedCompanyIds: updatedSelected });
  };

  const handleComplete = async () => {
    if (data.termsAccepted && data.privacyAccepted && !isSubmitting) {
      setIsSubmitting(true);
      try {
        console.log("Submitting registration data:", data);

        const response = await fetch("/api/save-registration", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(data)
        });

        const result = await response.json();

        if (result.success) {
          console.log("Registration saved successfully!");
          window.location.href = "/register/success";
        } else {
          alert(`Registration failed: ${result.error}`);
        }
      } catch (error) {
        console.error("Error submitting registration:", error);
        alert("Failed to submit registration. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="space-y-8" data-oid="tm7lf3k">
      {/* Selected AMC Companies with Checkboxes */}
      <div className="bg-slate-50 rounded-lg p-6" data-oid="skghu82">
        <h3
          className="text-lg font-medium text-slate-900 mb-4"
          data-oid="qu84vq_">

          Selected AMC Companies
        </h3>
        <div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          data-oid="4sm8m.a">

          {selectedCompanies.map((company) =>
          <div
            key={company.id}
            className="bg-white rounded-lg border border-slate-200 p-4"
            data-oid="750wkt7">

              <div className="flex items-start gap-3" data-oid="g5x0_v5">
                <input
                type="checkbox"
                checked={
                data.selectedCompanyIds?.includes(company.id) || false
                }
                onChange={() => handleCompanyToggle(company.id)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                data-oid="4xujnsf" />


                <div className="flex-1" data-oid="pfki1p-">
                  <h4
                  className="font-medium text-slate-900 mb-2"
                  data-oid="n9yd891">

                    {company.name}
                  </h4>
                  <p className="text-sm text-slate-600 mb-3" data-oid="scbvk2x">
                    State: {company.state}
                  </p>
                  <a
                  href={company.signupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-medium text-emerald-600 hover:text-emerald-700"
                  data-oid="86i4p7r">

                    Complete Signup →
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Terms and Privacy */}
      <div className="bg-slate-50 rounded-lg p-6" data-oid="d5x5ree">
        <h3
          className="text-lg font-medium text-slate-900 mb-4"
          data-oid="uve6ooq">

          Terms & Conditions
        </h3>
        <div className="space-y-4" data-oid="m8mli6y">
          <label className="flex items-start space-x-3" data-oid="d04e3x8">
            <input
              type="checkbox"
              checked={data.termsAccepted || false}
              onChange={(e) => updateData({ termsAccepted: e.target.checked })}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
              required
              data-oid="mbn1zh8" />


            <span className="text-sm text-slate-700" data-oid="8pqqn0h">
              I agree to the Terms of Service and acknowledge that I have read
              and understand the terms governing the use of this platform.
            </span>
          </label>

          <label className="flex items-start space-x-3" data-oid="-n_ed5.">
            <input
              type="checkbox"
              checked={data.privacyAccepted || false}
              onChange={(e) =>
              updateData({ privacyAccepted: e.target.checked })
              }
              className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
              required
              data-oid="g.rfpp8" />


            <span className="text-sm text-slate-700" data-oid="8k-5_2y">
              I agree to the Privacy Policy and consent to the collection and
              use of my information as described.
            </span>
          </label>
        </div>
      </div>

      {/* Complete Registration Button */}
      <div className="text-center" data-oid="v5ro3-g">
        <button
          onClick={handleComplete}
          disabled={
          !data.termsAccepted || !data.privacyAccepted || isSubmitting
          }
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
          data-oid="yflkysl">

          {isSubmitting ?
          <>
              <svg
              className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              data-oid="9mufq3n">

                <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                data-oid="o7marv_">
              </circle>
                <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                data-oid="5xv-wbo">
              </path>
              </svg>
              Saving Registration...
            </> :

          "Complete Registration"
          }
        </button>
        <p className="mt-3 text-sm text-slate-600" data-oid="1adu4d8">
          By completing registration, you confirm all information provided is
          accurate and complete.
        </p>
      </div>
    </div>);

}