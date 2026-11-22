console.log("FURNOVA Products frontend javascript file");

$(function () {
  // Toggle New Product Form Drawer
  $("#process-btn").on("click", () => {
    $(".dish-container").slideDown(350);
    $("#process-btn").fadeOut(150);
  });

  $("#cancel-btn").on("click", () => {
    $(".dish-container").slideUp(250, () => {
      $("#process-btn").fadeIn(150);
    });
  });

  // Live Catalog Table Search Filter
  $("#catalog-search-input").on("keyup", function () {
    const query = $(this).val().toLowerCase().trim();
    $("#furnova-products-table tbody tr.product-row").each(function () {
      const rowText = $(this).text().toLowerCase();
      $(this).toggle(rowText.indexOf(query) > -1);
    });
  });

  // AJAX Status Update + Pill Color Sync
  $(".new-product-status").on("change", async function (e) {
    const id = e.target.id;
    const $select = $(this);
    const productStatus = $select.val();

    try {
      const response = await axios.post(`/admin/product/${id}`, {
        productStatus: productStatus,
      });
      const result = response.data;
      if (result.data) {
        console.log("Furniture item status updated!");
        $select
          .removeClass("status-PAUSE status-PROCESS status-DELETE")
          .addClass(`status-${productStatus}`);
        $select.blur();
      } else {
        alert("Product update failed!");
      }
    } catch (err) {
      console.error(err);
      alert("Product update failed!");
    }
  });
});

function validateForm() {
  const productName = $(".product-name").val().trim();
  const productPrice = $(".product-price").val().trim();
  const productLeftCount = $(".product-left-count").val().trim();
  const productCollection = $(".product-collection").val();
  const productDesc = $(".product-desc").val().trim();
  const productStatus = $(".product-status").val();

  if (
    productName === "" ||
    productPrice === "" ||
    productLeftCount === "" ||
    productCollection === "" ||
    productDesc === "" ||
    productStatus === ""
  ) {
    alert("Please complete all required furniture details!");
    return false;
  }
  return true;
}

function previewFileHandler(input, order) {
  const file = input.files && input.files[0];
  if (!file) return;

  const validImageType = ["image/jpg", "image/jpeg", "image/png", "image/webp"];
  if (!validImageType.includes(file.type)) {
    alert("Please insert only .jpg, .jpeg, .png, or .webp images!");
    input.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = function () {
    $(`#image-section-${order}`)
      .attr("src", reader.result)
      .addClass("has-preview");
  };
  reader.readAsDataURL(file);
}
