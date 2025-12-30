/**
 * 测评小程序 - SheetDB数据共享解决方案
 * 
 * 此文件提供了将localStorage数据存储替换为SheetDB云数据库的功能
 * 实现多用户数据共享，支持多人同时参与测评并汇总数据
 */

// SheetDB配置信息（请替换为您自己的配置）
const SHEETDB_CONFIG = {
  BASE_URL: "https://sheetdb.io/api/v1/your-api-id",
  ADMIN_DATA_SHEET: "adminData",
  RATING_LEVELS_SHEET: "ratingLevels",
  SUBJECTS_SHEET: "subjects",
  ASSESSMENT_RECORDS_SHEET: "assessmentRecords"
};

// 保存数据到SheetDB
async function saveToSheetDB(sheet, data) {
  try {
    const url = `${SHEETDB_CONFIG.BASE_URL}/${sheet}`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result = await response.json();
    console.log(`数据保存到${sheet}成功:`, result);
    return result;
  } catch (error) {
    console.error(`保存数据到${sheet}失败:`, error);
    return null;
  }
}

// 从SheetDB加载数据
async function loadFromSheetDB(sheet, query = '') {
  try {
    let url = `${SHEETDB_CONFIG.BASE_URL}/${sheet}`;
    if (query) {
      url += `?${query}`;
    }
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log(`从${sheet}加载数据成功:`, data);
    return data;
  } catch (error) {
    console.error(`从${sheet}加载数据失败:`, error);
    return null;
  }
}

// 更新SheetDB中的数据
async function updateInSheetDB(sheet, id, data) {
  try {
    const url = `${SHEETDB_CONFIG.BASE_URL}/${sheet}/${id}`;
    
    const response = await fetch(url, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result = await response.json();
    console.log(`更新${sheet}中的数据成功:`, result);
    return result;
  } catch (error) {
    console.error(`更新${sheet}中的数据失败:`, error);
    return null;
  }
}

// 删除SheetDB中的数据
async function deleteFromSheetDB(sheet, id) {
  try {
    const url = `${SHEETDB_CONFIG.BASE_URL}/${sheet}/${id}`;
    
    const response = await fetch(url, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result = await response.json();
    console.log(`从${sheet}删除数据成功:`, result);
    return result;
  } catch (error) {
    console.error(`从${sheet}删除数据失败:`, error);
    return null;
  }
}

// 替换localStorage数据存储为SheetDB
function setupSheetDBDataSharing() {
  console.log('设置SheetDB数据共享...');
  
  // 保存原始的loadData和saveData函数
  const originalLoadData = window.loadData;
  const originalSaveData = window.saveData;
  
  // 重写loadData函数，从SheetDB加载数据
  window.loadData = async function() {
    try {
      console.log('从SheetDB加载数据...');
      
      // 加载管理员数据
      const adminData = await loadFromSheetDB(SHEETDB_CONFIG.ADMIN_DATA_SHEET);
      if (adminData && adminData.length > 0) {
        window.adminData = adminData[0];
        console.log('管理员数据加载成功');
      } else {
        console.log('未找到管理员数据，使用默认数据');
        // 如果没有数据，使用原始函数从localStorage加载
        originalLoadData();
      }
      
      // 加载等级设置
      const ratingLevels = await loadFromSheetDB(SHEETDB_CONFIG.RATING_LEVELS_SHEET);
      if (ratingLevels && ratingLevels.length > 0) {
        window.ratingLevels = ratingLevels.map(level => ({
          id: parseInt(level.id),
          name: level.name,
          color: level.color,
          maxCount: parseInt(level.maxCount)
        }));
        console.log('等级设置加载成功');
      }
      
      // 加载被测评者
      const subjects = await loadFromSheetDB(SHEETDB_CONFIG.SUBJECTS_SHEET);
      if (subjects && subjects.length > 0) {
        window.subjects = subjects.map(subject => ({
          id: parseInt(subject.id),
          name: subject.name,
          ratings: JSON.parse(subject.ratings || '[]')
        }));
        console.log('被测评者数据加载成功');
      }
      
      // 加载测评记录
      const records = await loadFromSheetDB(SHEETDB_CONFIG.ASSESSMENT_RECORDS_SHEET);
      if (records && records.length > 0) {
        window.assessmentRecords = records.map(record => ({
          id: record.id,
          subjectId: parseInt(record.subjectId),
          levelId: parseInt(record.levelId),
          assessorId: record.assessorId,
          timestamp: record.timestamp
        }));
        console.log('测评记录加载成功');
      }
      
      console.log('所有数据加载完成');
    } catch (error) {
      console.error('从SheetDB加载数据失败:', error);
      // 加载失败时，使用原始函数从localStorage加载
      originalLoadData();
    }
  };
  
  // 重写saveData函数，保存数据到SheetDB
  window.saveData = async function() {
    try {
      console.log('保存数据到SheetDB...');
      
      // 保存管理员数据
      const adminDataExists = await loadFromSheetDB(SHEETDB_CONFIG.ADMIN_DATA_SHEET);
      if (adminDataExists && adminDataExists.length > 0) {
        await updateInSheetDB(SHEETDB_CONFIG.ADMIN_DATA_SHEET, 1, window.adminData);
      } else {
        await saveToSheetDB(SHEETDB_CONFIG.ADMIN_DATA_SHEET, window.adminData);
      }
      console.log('管理员数据保存成功');
      
      // 保存等级设置
      await deleteFromSheetDB(SHEETDB_CONFIG.RATING_LEVELS_SHEET);
      for (const level of window.ratingLevels) {
        await saveToSheetDB(SHEETDB_CONFIG.RATING_LEVELS_SHEET, {
          id: level.id,
          name: level.name,
          color: level.color,
          maxCount: level.maxCount
        });
      }
      console.log('等级设置保存成功');
      
      // 保存被测评者
      await deleteFromSheetDB(SHEETDB_CONFIG.SUBJECTS_SHEET);
      for (const subject of window.subjects) {
        await saveToSheetDB(SHEETDB_CONFIG.SUBJECTS_SHEET, {
          id: subject.id,
          name: subject.name,
          ratings: JSON.stringify(subject.ratings)
        });
      }
      console.log('被测评者数据保存成功');
      
      // 保存测评记录（只保存新记录，避免覆盖）
      const existingRecords = await loadFromSheetDB(SHEETDB_CONFIG.ASSESSMENT_RECORDS_SHEET);
      const existingIds = existingRecords ? existingRecords.map(r => r.id) : [];
      
      for (const record of window.assessmentRecords) {
        if (!existingIds.includes(record.id)) {
          await saveToSheetDB(SHEETDB_CONFIG.ASSESSMENT_RECORDS_SHEET, {
            id: record.id,
            subjectId: record.subjectId,
            levelId: record.levelId,
            assessorId: record.assessorId,
            timestamp: record.timestamp
          });
        }
      }
      console.log('测评记录保存成功');
      
      console.log('所有数据保存完成');
    } catch (error) {
      console.error('保存数据到SheetDB失败:', error);
      // 保存失败时，使用原始函数保存到localStorage
      originalSaveData();
    }
  };
  
  // 重写handleSubmitAssessment函数，确保数据同步
  const originalSubmitAssessment = window.submitAssessment;
  window.submitAssessment = async function() {
    // 调用原始函数
    originalSubmitAssessment();
    
    // 确保数据保存到SheetDB
    if (window.currentPage === 'assessment-completed') {
      await window.saveData();
    }
  };
  
  console.log('SheetDB数据共享设置完成');
}

// 初始化数据共享（在页面加载完成后调用）
document.addEventListener('DOMContentLoaded', function() {
  // 检查是否需要启用数据共享
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('useSheetDB') === 'true') {
    console.log('检测到启用SheetDB数据共享');
    setupSheetDBDataSharing();
    
    // 重新加载数据
    if (typeof window.loadData === 'function') {
      window.loadData();
    }
  }
});

/* 
使用说明：

1. 创建Google Sheets表格：
   - 访问 https://sheets.new 创建新表格
   - 创建四个工作表：adminData、ratingLevels、subjects、assessmentRecords
   - 设置适当的列标题

2. 注册SheetDB账号：
   - 访问 https://sheetdb.io/ 并注册免费账号
   - 创建新API，连接您的Google Sheets
   - 获取API端点URL

3. 配置本文件：
   - 替换SHEETDB_CONFIG中的BASE_URL为您的API端点
   - 根据需要调整其他配置

4. 在index.html文件的</body>标签前引入本文件：
   <script src="sheetdb-data.js"></script>

5. 访问应用时添加参数?useSheetDB=true启用数据共享功能

注意事项：
- SheetDB免费版每月有1000次API请求限制
- 首次使用时，需要先以管理员身份登录并设置测评规则
- 定期备份您的Google Sheets数据
*/