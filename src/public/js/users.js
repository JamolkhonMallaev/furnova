console.log("FURNOVA Users frontend javascript file");

$(function () {
  // Live User Search Filter
  $("#user-search-input").on("keyup", function () {
    const query = $(this).val().toLowerCase().trim();
    $("#furnova-users-table tbody tr.user-row").each(function () {
      const rowText = $(this).text().toLowerCase();
      $(this).toggle(rowText.indexOf(query) > -1);
    });
  });

  // AJAX Customer Status Update + Pill Color Sync
  $(".member-status").on("change", function (e) {
    const id = e.target.id;
    const $select = $(this);
    const customerStatus = $select.val();

    axios
      .post("/admin/user/edit", { _id: id, status: customerStatus })
      .then((response) => {
        const result = response.data;
        if (result.data) {
          console.log("User status updated!");
          $select
            .removeClass("status-ACTIVE status-BLOCKED status-DELETED")
            .addClass(`status-${customerStatus}`);
          $select.blur();
        } else {
          alert("Failed to update user!");
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to update user!");
      });
  });
});
