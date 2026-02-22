let currentPage = "";
let selectedRow = null;
let isEditing = false;

function loadPage(page) {
  currentPage = page;
  selectedRow = null;
  isEditing = false;

  const content = document.getElementById("pageContent");

  if (page === "user") {
    content.innerHTML = `
      <h2>User Master</h2>
      <label>User Name *</label><br>
      <input type="text"><br><br>

      <label>Password *</label><br>
      <input type="password"><br><br>

      <label>Confirm Password *</label><br>
      <input type="password">
    `;
  }

  if (page === "sap") {
    content.innerHTML = `
      <h2>SAP Document Master</h2>
      <label>Document For</label><br>
      <select>
        <option>Inward</option>
      </select><br><br>

      <label>Document Code *</label><br>
      <input type="text"><br><br>

      <label>Document Name *</label><br>
      <input type="text">
    `;
  }

  if (page === "device") {
    content.innerHTML = `
      <h2>Device Approval</h2>
      <table border="1" width="100%" cellpadding="5">
        <tr>
          <th>Device ID</th>
          <th>IMEI</th>
          <th>Description</th>
          <th>Approve</th>
        </tr>
        <tr>
          <td>1</td>
          <td>123456789</td>
          <td>Test Device</td>
          <td><input type="checkbox"></td>
        </tr>
      </table>
    `;
  }

  if (page === "plant") {
    content.innerHTML = `
      <h2>Plant Details</h2>
      <table id="plantTable" border="1" width="100%" cellpadding="5">
        <thead>
          <tr>
            <th>Plant Code</th>
            <th>Plant Name</th>
            <th>Allow Other</th>
            <th>Time Bound</th>
            <th>Time Limit</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    `;

    document.getElementById("plantTable").addEventListener("click", function(e) {
      const row = e.target.closest("tr");
      if (row && row.parentNode.tagName === "TBODY") {
        if (selectedRow) selectedRow.classList.remove("selected");
        selectedRow = row;
        row.classList.add("selected");
      }
    });
  }
}

/* TOOLBAR BUTTON EVENTS */
document.getElementById("addBtn").onclick = addRow;
document.getElementById("editBtn").onclick = editRow;
document.getElementById("deleteBtn").onclick = deleteRow;
document.getElementById("saveBtn").onclick = saveRow;
document.getElementById("cancelBtn").onclick = () => loadPage("plant");
document.getElementById("closeBtn").onclick = () => loadPage("");

function addRow() {
  if (currentPage !== "plant") return;
  if (isEditing) return alert("Finish editing first");

  const tbody = document.querySelector("#plantTable tbody");
  const row = tbody.insertRow();

  row.innerHTML = `
    <td><input type="text"></td>
    <td><input type="text"></td>
    <td>
      <select>
        <option>Yes</option>
        <option>No</option>
      </select>
    </td>
    <td>
      <select>
        <option>Yes</option>
        <option>No</option>
      </select>
    </td>
    <td><input type="number"></td>
  `;

  selectedRow = row;
  isEditing = true;
}

function editRow() {
  if (currentPage !== "plant") return;
  if (!selectedRow) return alert("Select row first");
  if (isEditing) return;

  const cells = selectedRow.cells;

  cells[0].innerHTML = `<input type="text" value="${cells[0].innerText}">`;
  cells[1].innerHTML = `<input type="text" value="${cells[1].innerText}">`;
  cells[2].innerHTML = `
    <select>
      <option ${cells[2].innerText==="Yes"?"selected":""}>Yes</option>
      <option ${cells[2].innerText==="No"?"selected":""}>No</option>
    </select>`;
  cells[3].innerHTML = `
    <select>
      <option ${cells[3].innerText==="Yes"?"selected":""}>Yes</option>
      <option ${cells[3].innerText==="No"?"selected":""}>No</option>
    </select>`;
  cells[4].innerHTML = `<input type="number" value="${cells[4].innerText}">`;

  isEditing = true;
}

function saveRow() {
  if (currentPage !== "plant") return;
  if (!selectedRow) return;

  const inputs = selectedRow.querySelectorAll("input, select");
  if (inputs.length === 0) return;

  selectedRow.cells[0].innerText = inputs[0].value;
  selectedRow.cells[1].innerText = inputs[1].value;
  selectedRow.cells[2].innerText = inputs[2].value;
  selectedRow.cells[3].innerText = inputs[3].value;
  selectedRow.cells[4].innerText = inputs[4].value;

  isEditing = false;
}

function deleteRow() {
  if (currentPage !== "plant") return;
  if (!selectedRow) return alert("Select row first");

  selectedRow.remove();
  selectedRow = null;
}
