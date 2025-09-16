 // DOM elements
const generateReportBtn = document.getElementById('generateReportBtn');
const searchInput = document.getElementById('searchInput');
const typeFilter = document.getElementById('typeFilter');
const statusFilter = document.getElementById('statusFilter');
const startDate = document.getElementById('startDate');
const endDate = document.getElementById('endDate');
const reportsTable = document.getElementById('reportsTable');
const modal = document.getElementById('reportModal');
const closeModal = document.querySelector('.close');
const cancelBtn = document.querySelector('.cancel-btn');
const reportForm = document.getElementById('reportForm');
const prevPage = document.getElementById('prevPage');
const nextPage = document.getElementById('nextPage');

// Sample data for demonstration
const reportsData = [
  {
    id: 1,
    name: 'Q1 Financial Report',
    type: 'financial',
    date: '2023-03-31',
    status: 'completed'
  },
  {
    id: 2,
    name: 'Maintenance Report',
    type: 'technical',
    date: '2023-04-15',
    status: 'pending'
  },
  {
    id: 3,
    name: 'Monthly Performance Report',
    type: 'administrative',
    date: '2023-04-20',
    status: 'draft'
  },
  {
    id: 4,
    name: 'Market Analysis Report',
    type: 'financial',
    date: '2023-05-05',
    status: 'completed'
  },
  {
    id: 5,
    name: 'Technical Audit Report',
    type: 'technical',
    date: '2023-05-12',
    status: 'pending'
  },
  {
    id: 6,
    name: 'HR Recruitment Report',
    type: 'administrative',
    date: '2023-05-18',
    status: 'completed'
  }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
  // Set default date values
  const today = new Date();
  const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  
  startDate.valueAsDate = firstDayOfMonth;
  endDate.valueAsDate = lastDayOfMonth;
  
  // Render the table with initial data
  renderTable(reportsData);
  
  // Add event listeners
  addEventListeners();
});

// Add event listeners
function addEventListeners() {
  // Open modal
  generateReportBtn.addEventListener('click', function() {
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
  reportForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const reportName = document.getElementById('reportName').value;
    const reportType = document.getElementById('reportType').value;
    const reportDate = document.getElementById('reportDate').value;
    const reportStatus = document.getElementById('reportStatus').value;
    
    // Create new report object
    const newReport = {
      id: reportsData.length + 1,
      name: reportName,
      type: reportType,
      date: reportDate,
      status: reportStatus
    };
    
    // Add to data array
    reportsData.push(newReport);
    
    // Re-render table
    renderTable(reportsData);
    
    // Reset form and close modal
    reportForm.reset();
    modal.style.display = 'none';
    
    // Show success message
    alert('Report generated successfully!');
  });
  
  // Filter functionality
  searchInput.addEventListener('input', applyFilters);
  typeFilter.addEventListener('change', applyFilters);
  statusFilter.addEventListener('change', applyFilters);
  startDate.addEventListener('change', applyFilters);
  endDate.addEventListener('change', applyFilters);
  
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
  const searchTerm = searchInput.value.toLowerCase();
  const typeValue = typeFilter.value;
  const statusValue = statusFilter.value;
  const startDateValue = startDate.value;
  const endDateValue = endDate.value;
  
  const filteredData = reportsData.filter(report => {
    // Search filter
    const matchesSearch = report.name.toLowerCase().includes(searchTerm);
    
    // Type filter
    const matchesType = typeValue === 'all' || report.type === typeValue;
    
    // Status filter
    const matchesStatus = statusValue === 'all' || report.status === statusValue;
    
    // Date filter
    const reportDate = new Date(report.date);
    const start = new Date(startDateValue);
    const end = new Date(endDateValue);
    end.setDate(end.getDate() + 1); // Include end date
    
    const matchesDate = reportDate >= start && reportDate <= end;
    
    return matchesSearch && matchesType && matchesStatus && matchesDate;
  });
  
  renderTable(filteredData);
}

// Render table with data
function renderTable(data) {
  reportsTable.innerHTML = '';
  
  if (data.length === 0) {
    reportsTable.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: 30px; color: #7f8c8d;">
          <i class="fas fa-inbox" style="font-size: 48px; margin-bottom: 15px; display: block;"></i>
          <p>No reports found matching your criteria</p>
        </td>
      </tr>
    `;
    return;
  }
  
  data.forEach(report => {
    const row = document.createElement('tr');
    
    // Format status and type for display
    const statusClass = report.status;
    const statusText = report.status.charAt(0).toUpperCase() + report.status.slice(1);
    
    const typeClass = report.type;
    const typeText = report.type.charAt(0).toUpperCase() + report.type.slice(1);
    
    row.innerHTML = `
      <td>${report.id}</td>
      <td>${report.name}</td>
      <td><span class="type ${typeClass}">${typeText}</span></td>
      <td>${report.date}</td>
      <td><span class="status ${statusClass}">${statusText}</span></td>
      <td class="actions">
        <i class="fas fa-eye view" title="View"></i>
        <i class="fas fa-download download" title="Download"></i>
        <i class="fas fa-print print" title="Print"></i>
        <i class="fas fa-trash delete" title="Delete"></i>
      </td>
    `;
    
    // Add event listeners to action icons
    const actions = row.querySelectorAll('.actions i');
    actions[0].addEventListener('click', () => viewReport(report.id));
    actions[1].addEventListener('click', () => downloadReport(report.id));
    actions[2].addEventListener('click', () => printReport(report.id));
    actions[3].addEventListener('click', () => deleteReport(report.id));
    
    reportsTable.appendChild(row);
  });
}

// Action functions
function viewReport(id) {
  const report = reportsData.find(r => r.id === id);
  alert(`Viewing report: ${report.name}`);
}

function downloadReport(id) {
  const report = reportsData.find(r => r.id === id);
  alert(`Downloading report: ${report.name}`);
}

function printReport(id) {
  const report = reportsData.find(r => r.id === id);
  alert(`Printing report: ${report.name}`);
}

function deleteReport(id) {
  if (confirm('Are you sure you want to delete this report?')) {
    const index = reportsData.findIndex(r => r.id === id);
    if (index !== -1) {
      reportsData.splice(index, 1);
      applyFilters(); // Re-apply filters to update the table
      alert('Report deleted successfully!');
    }
  }
}