 // DOM elements
const addUserBtn = document.getElementById('addUserBtn');
const searchInput = document.getElementById('searchInput');
const roleFilter = document.getElementById('roleFilter');
const statusFilter = document.getElementById('statusFilter');
const exportBtn = document.getElementById('exportBtn');
const selectAll = document.getElementById('selectAll');
const userCheckboxes = document.querySelectorAll('.user-checkbox');
const usersTable = document.getElementById('usersTable');
const modal = document.getElementById('userModal');
const closeModal = document.querySelector('.close');
const cancelBtn = document.querySelector('.cancel-btn');
const userForm = document.getElementById('userForm');
const prevPage = document.getElementById('prevPage');
const nextPage = document.getElementById('nextPage');
const modalTitle = document.getElementById('modalTitle');

// Sample data for demonstration
const usersData = [
  {
    id: 1,
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@gmail.com',
    role: 'admin',
    status: 'active',
    lastLogin: '2023-05-15 09:42',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    id: 2,
    firstName: 'Emma',
    lastName: 'Johnson',
    email: 'emma.johnson@gmail.com',
    role: 'editor',
    status: 'active',
    lastLogin: '2023-05-18 14:23',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    id: 3,
    firstName: 'Michael',
    lastName: 'Brown',
    email: 'michael.brown@gmail.com',
    role: 'viewer',
    status: 'inactive',
    lastLogin: '2023-04-30 16:54',
    avatar: 'https://randomuser.me/api/portraits/men/22.jpg'
  },
  {
    id: 4,
    firstName: 'Sarah',
    lastName: 'Wilson',
    email: 'sarah.wilson@gmail.com',
    role: 'editor',
    status: 'pending',
    lastLogin: null,
    avatar: 'https://randomuser.me/api/portraits/women/65.jpg'
  }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
  // Render the table with initial data
  renderTable(usersData);
  
  // Add event listeners
  addEventListeners();
});

// Add event listeners
function addEventListeners() {
  // Open modal
  addUserBtn.addEventListener('click', function() {
    modalTitle.textContent = 'Add New User';
    userForm.reset();
    modal.style.display = 'flex';
  });
  
  // Close modal
  closeModal.addEventListener('click', function() {
    modal.style.display = 'none';
  });
  
  cancelBtn.addEventListener('click', function() {
    modal.style.display = 'none';
  });
  
  // Close modal when clicking outside
  window.addEventListener('click', function(event) {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  });
  
  // Form submission
  userForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const role = document.getElementById('role').value;
    const status = document.getElementById('status').value;
    
    // Create new user object
    const newUser = {
      id: usersData.length + 1,
      firstName: firstName,
      lastName: lastName,
      email: email,
      role: role,
      status: status,
      lastLogin: null,
      avatar: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 99)}.jpg`
    };
    
    // Add to data array
    usersData.push(newUser);
    
    // Re-render table
    renderTable(usersData);
    
    // Reset form and close modal
    userForm.reset();
    modal.style.display = 'none';
    
    // Show success message
    alert('User added successfully!');
  });
  
  // Filter functionality
  searchInput.addEventListener('input', applyFilters);
  roleFilter.addEventListener('change', applyFilters);
  statusFilter.addEventListener('change', applyFilters);
  
  // Export functionality
  exportBtn.addEventListener('click', function() {
    const filteredData = getFilteredData();
    if (filteredData.length === 0) {
      alert('No users to export');
      return;
    }
    
    // In a real app, this would export to CSV or Excel
    alert(`Exporting ${filteredData.length} users`);
  });
  
  // Select all functionality
  selectAll.addEventListener('change', function() {
    const isChecked = this.checked;
    document.querySelectorAll('.user-checkbox').forEach(checkbox => {
      checkbox.checked = isChecked;
    });
  });
  
  // Pagination
  prevPage.addEventListener('click', function() {
    // In a real app, this would fetch previous page data
    alert('Previous page clicked');
  });
  
  nextPage.addEventListener('click', function() {
    // In a real app, this would fetch next page data
    alert('Next page clicked');
  });
}

// Apply filters to the table
function applyFilters() {
  const filteredData = getFilteredData();
  renderTable(filteredData);
}

// Get filtered data based on current filters
function getFilteredData() {
  const searchTerm = searchInput.value.toLowerCase();
  const roleValue = roleFilter.value;
  const statusValue = statusFilter.value;
  
  return usersData.filter(user => {
    // Search filter
    const matchesSearch = 
      user.firstName.toLowerCase().includes(searchTerm) ||
      user.lastName.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm);
    
    // Role filter
    const matchesRole = roleValue === 'all' || user.role === roleValue;
    
    // Status filter
    const matchesStatus = statusValue === 'all' || user.status === statusValue;
    
    return matchesSearch && matchesRole && matchesStatus;
  });
}

// Render table with data
function renderTable(data) {
  usersTable.innerHTML = '';
  
  if (data.length === 0) {
    usersTable.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; padding: 30px; color: #7f8c8d;">
          <i class="fas fa-user-slash" style="font-size: 48px; margin-bottom: 15px; display: block;"></i>
          <p>No users found matching your criteria</p>
        </td>
      </tr>
    `;
    return;
  }
  
  data.forEach(user => {
    const row = document.createElement('tr');
    
    // Format status and role for display
    const statusClass = user.status;
    const statusText = user.status.charAt(0).toUpperCase() + user.status.slice(1);
    
    const roleClass = user.role;
    const roleText = user.role.charAt(0).toUpperCase() + user.role.slice(1);
    
    // Format last login
    const lastLogin = user.lastLogin || 'Not logged in yet';
    
    row.innerHTML = `
      <td>
        <input type="checkbox" class="user-checkbox">
      </td>
      <td>
        <div class="user-info">
          <img src="${user.avatar}" alt="User Avatar">
          <div class="user-details">
            <span class="user-name">${user.firstName} ${user.lastName}</span>
            <span class="user-id">ID: USR-${user.id.toString().padStart(3, '0')}</span>
          </div>
        </div>
      </td>
      <td>${user.email}</td>
      <td><span class="role ${roleClass}">${roleText}</span></td>
      <td><span class="status ${statusClass}">${statusText}</span></td>
      <td>${lastLogin}</td>
      <td class="actions">
        <i class="fas fa-edit edit" title="Edit"></i>
        <i class="fas fa-key reset" title="Reset Password"></i>
        <i class="fas fa-ban deactivate" title="Deactivate"></i>
        <i class="fas fa-trash delete" title="Delete"></i>
      </td>
    `;
    
    // Add event listeners to action icons
    const actions = row.querySelectorAll('.actions i');
    actions[0].addEventListener('click', () => editUser(user.id));
    actions[1].addEventListener('click', () => resetPassword(user.id));
    actions[2].addEventListener('click', () => toggleUserStatus(user.id));
    actions[3].addEventListener('click', () => deleteUser(user.id));
    
    usersTable.appendChild(row);
  });
}

// Action functions
function editUser(id) {
  const user = usersData.find(u => u.id === id);
  alert(`Editing user: ${user.firstName} ${user.lastName}`);
  
  // In a real app, this would populate the modal with user data
  modalTitle.textContent = 'Edit User';
  document.getElementById('firstName').value = user.firstName;
  document.getElementById('lastName').value = user.lastName;
  document.getElementById('email').value = user.email;
  document.getElementById('role').value = user.role;
  document.getElementById('status').value = user.status;
  
  modal.style.display = 'flex';
}

function resetPassword(id) {
  const user = usersData.find(u => u.id === id);
  if (confirm(`Reset password for ${user.firstName} ${user.lastName}?`)) {
    alert(`Password reset email sent to ${user.email}`);
  }
}

function toggleUserStatus(id) {
  const user = usersData.find(u => u.id === id);
  const newStatus = user.status === 'active' ? 'inactive' : 'active';
  const action = newStatus === 'active' ? 'activate' : 'deactivate';
  
  if (confirm(`${action.charAt(0).toUpperCase() + action.slice(1)} ${user.firstName} ${user.lastName}?`)) {
    user.status = newStatus;
    applyFilters(); // Re-apply filters to update the table
    alert(`User ${action}d successfully!`);
  }
}

function deleteUser(id) {
  const user = usersData.find(u => u.id === id);
  if (confirm(`Are you sure you want to delete ${user.firstName} ${user.lastName}?`)) {
    const index = usersData.findIndex(u => u.id === id);
    if (index !== -1) {
      usersData.splice(index, 1);
      applyFilters(); // Re-apply filters to update the table
      alert('User deleted successfully!');
    }
  }
}