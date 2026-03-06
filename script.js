// Robust version of the form/item logic
var myForm = document.getElementById("myForm");
var myInput = document.getElementById("myInput");
var myItem = document.getElementById("myItem"); // container for created items

// Utility to escape text to avoid inserting raw HTML
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/\"/g, '&quot;')
              .replace(/'/g, '&#39;');
}

if (myForm) {
    myForm.addEventListener("submit", function(event) {
        event.preventDefault();
        var value = myInput ? myInput.value.trim() : '';
        if (value) {
            createItem(value);
        } else if (myInput) {
            // optional: provide a tiny feedback; here we just focus
            myInput.focus();
        }
    });
}

function createItem(inputItem) {
    if (!myItem) return;
    var container = document.createElement('div');
    container.className = 'list-item';

    // safe text insertion
    var span = document.createElement('span');
    span.innerHTML = escapeHtml(inputItem);
    container.appendChild(span);

    var del = document.createElement('button');
    del.type = 'button';
    del.className = 'delete-btn';
    del.textContent = 'Delete';
    del.addEventListener('click', function() {
        deleteItem(del);
    });
    container.appendChild(del);

    myItem.appendChild(container);

    if (myInput) {
        myInput.value = '';
        myInput.focus();
    }
}

function deleteItem(elementToDelete) {
    if (!elementToDelete) return;
    var parent = elementToDelete.parentElement;
    if (parent) parent.remove();
}