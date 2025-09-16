 // عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
  // إضافة أحداث للنقر على الأزرار
  document.getElementById('uploadBtn').addEventListener('click', function() {
    alert('Upload button clicked!');
  });
  
  document.getElementById('uploadFileBtn').addEventListener('click', function() {
    alert('Upload file button clicked!');
  });
  
  // إضافة أحداث لأيقونات الإجراءات
  const actionIcons = document.querySelectorAll('.actions i');
  actionIcons.forEach(icon => {
    icon.addEventListener('click', function() {
      const action = this.classList[1];
      const contractName = this.closest('tr').querySelector('td:nth-child(2)').textContent;
      
      switch(action) {
        case 'fa-eye':
          alert(`Viewing contract: ${contractName}`);
          break;
        case 'fa-download':
          alert(`Downloading contract: ${contractName}`);
          break;
        case 'fa-trash':
          if(confirm(`Are you sure you want to delete ${contractName}?`)) {
            alert(`Contract ${contractName} deleted!`);
          }
          break;
      }
    });
  });
  
  // إضافة وظيفة البحث والتصفية
  document.getElementById('searchInput').addEventListener('input', filterContracts);
  document.getElementById('statusFilter').addEventListener('change', filterContracts);
});

// وظيفة تصفية العقود
function filterContracts() {
  const searchText = document.getElementById('searchInput').value.toLowerCase();
  const statusFilter = document.getElementById('statusFilter').value;
  const rows = document.querySelectorAll('#contractsTable tr');
  
  rows.forEach(row => {
    const name = row.querySelector('td:nth-child(2)').textContent.toLowerCase();
    const status = row.querySelector('.status').textContent.toLowerCase();
    
    const matchesSearch = name.includes(searchText);
    const matchesStatus = statusFilter === 'all' || status === statusFilter;
    
    if (matchesSearch && matchesStatus) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
}