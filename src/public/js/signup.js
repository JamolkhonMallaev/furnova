console.log("FURNOVA Signup frontend javascript file");

$(function () {
  const fileTarget = $(".file-box .upload-hidden");

  fileTarget.on("change", function () {
    if (window.FileReader && this.files && this.files[0]) {
      const uploadFile = this.files[0];
      const validImageType = ["image/jpg", "image/jpeg", "image/png"];

      if (!validImageType.includes(uploadFile.type)) {
        alert("Please insert only .jpg, .jpeg, or .png images!");
        this.value = "";
        return;
      }

      $(".upload-img-frame")
        .attr("src", URL.createObjectURL(uploadFile))
        .addClass("success");
      $(this).siblings(".upload-name").val(uploadFile.name);
    }
  });
});

function validateSignupForm() {
  const memberNick = $(".member-nick").val().trim();
  const memberPhone = $(".member-phone").val().trim();
  const memberPassword = $(".member-password").val();
  const confirmPassword = $(".confirm-password").val();

  if (
    memberNick === "" ||
    memberPhone === "" ||
    memberPassword === "" ||
    confirmPassword === ""
  ) {
    alert("Please fill in all required showroom credentials!");
    return false;
  }

  if (memberPassword !== confirmPassword) {
    alert("Passwords do not match. Please verify and try again!");
    return false;
  }

  const memberImage = $(".member-image").get(0).files[0];
  if (!memberImage) {
    alert("Please upload a showroom profile photo!");
    return false;
  }

  return true;
}
