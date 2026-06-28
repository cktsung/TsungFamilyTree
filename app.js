// Global State
let rawMembersData = []; // Full original dataset
let membersData = [];    // Current active filtered dataset
let memberMap = new Map();
let unitsList = [];
let unitMap = new Map(); // Member ID -> Unit ID
let rootUnits = [];

// SVG Transformation State
let translateX = 0;
let translateY = 0;
let scale = 1;
let isDragging = false;
let startDragX = 0;
let startDragY = 0;

// Pinch to Zoom state for mobile
let initialPinchDistance = 0;
let initialScale = 1;
let pinchCenterX = 0;
let pinchCenterY = 0;

// Selected Node State
let selectedNodeId = null;
let currentView = 'list'; // 'list' is default now

// Layout Constants
const NODE_WIDTH = 140;
const NODE_HEIGHT = 70;
const SPOUSE_SPACING = 40;
const SIBLING_SPACING = 60;
const GENERATION_HEIGHT = 160;
const PADDING_TOP = 80;

// DOM Elements
const svgElement = document.getElementById('tree-svg');
const contentGroup = document.getElementById('tree-content-group');
const viewport = document.getElementById('canvas-viewport');
const listViewViewport = document.getElementById('list-view-viewport');
const listViewContentRoot = document.getElementById('list-view-content-root');
const canvasControls = document.querySelector('.canvas-controls');

const searchInput = document.getElementById('search-input');
const clearSearchBtn = document.getElementById('clear-search');
const suggestionsPanel = document.getElementById('search-suggestions');

const memberASelect = document.getElementById('member-a-select');
const memberBSelect = document.getElementById('member-b-select');
const calculateBtn = document.getElementById('calculate-btn');
const calcResultContainer = document.getElementById('calc-result');
const calcResultValue = document.getElementById('calc-result-value');
const calcResultPath = document.getElementById('calc-result-path');

// Calculator Modal Elements
const openCalcBtn = document.getElementById('open-calc-btn');
const calculatorModal = document.getElementById('calculator-modal');
const closeCalcBtn = document.getElementById('close-calc-btn');

// View Toggle & Branch Filter
const toggleChartBtn = document.getElementById('toggle-chart-btn');
const toggleListBtn = document.getElementById('toggle-list-btn');
const branchSelect = document.getElementById('branch-select');

// ==========================================================================
// 1. Data Initialization & Normalization
// ==========================================================================

async function init() {
  try {
    // Loaded from family_data.js (via script tag)
    rawMembersData = FAMILY_DATA;
    
    // Build map for fast lookup
    rawMembersData.forEach(m => {
      m.parents = m.parents || [];
      m.spouses = m.spouses || [];
      m.children = m.children || [];
      memberMap.set(m.id, m);
    });

    // Default to all members
    membersData = [...rawMembersData];

    buildLayoutUnits();
    calculateLayout();
    renderTree();
    populateSelects();
    renderListView();
    setupEventHandlers();
    updateBreadcrumbs(null); // Initialize breadcrumbs bar
    
    // Fit view on load
    setTimeout(fitView, 100);
  } catch (error) {
    console.error("Failed to initialize family tree:", error);
  }
}

// Group current active members into "Units" (Single or Couple)
function buildLayoutUnits() {
  unitsList = [];
  unitMap.clear();
  const processedMembers = new Set();
  const activeMemberIds = new Set(membersData.map(m => m.id));

  // 1. Process Couples first
  membersData.forEach(member => {
    if (processedMembers.has(member.id)) return;

    // Check if member has a spouse in current filtered dataset
    const spouseId = member.spouses.find(sId => activeMemberIds.has(sId));
    if (spouseId && !processedMembers.has(spouseId)) {
      const spouse = memberMap.get(spouseId);
      
      const members = member.gender === 'male' ? [member, spouse] : [spouse, member];
      const unitId = `unit-${members[0].id}-${members[1].id}`;
      
      const unit = {
        id: unitId,
        type: 'couple',
        members: members,
        childrenUnits: [],
        parentUnit: null,
        generation: Math.min(member.generation, spouse.generation),
        x: 0,
        y: 0,
        unitWidth: NODE_WIDTH * 2 + SPOUSE_SPACING,
        subtreeWidth: 0
      };

      unitsList.push(unit);
      unitMap.set(member.id, unit.id);
      unitMap.set(spouseId, unit.id);
      processedMembers.add(member.id);
      processedMembers.add(spouseId);
    }
  });

  // 2. Process remaining Singles
  membersData.forEach(member => {
    if (processedMembers.has(member.id)) return;

    const unitId = `unit-${member.id}`;
    const unit = {
      id: unitId,
      type: 'single',
      members: [member],
      childrenUnits: [],
      parentUnit: null,
      generation: member.generation,
      x: 0,
      y: 0,
      unitWidth: NODE_WIDTH,
      subtreeWidth: 0
    };

    unitsList.push(unit);
    unitMap.set(member.id, unit.id);
    processedMembers.add(member.id);
  });

  // 3. Link parent-child Units
  rootUnits = [];
  unitsList.forEach(unit => {
    const bloodMember = unit.members[0];
    const parentIds = bloodMember.parents || [];
    
    let parentUnit = null;
    for (const pId of parentIds) {
      const pUnitId = unitMap.get(pId);
      if (pUnitId) {
        parentUnit = unitsList.find(u => u.id === pUnitId);
        break;
      }
    }

    if (parentUnit) {
      unit.parentUnit = parentUnit;
      parentUnit.childrenUnits.push(unit);
    } else {
      rootUnits.push(unit);
    }
  });

  // Sort root units by generation so rendering is orderly
  rootUnits.sort((a, b) => a.generation - b.generation);
}

// ==========================================================================
// 2. Tree Layout Algorithm (Recursive post/pre-order)
// ==========================================================================

function calculateLayout() {
  rootUnits.forEach(calculateSubtreeWidth);

  let currentRootX = 1000;
  rootUnits.forEach((root, idx) => {
    if (idx > 0) {
      currentRootX += rootUnits[idx - 1].subtreeWidth / 2 + root.subtreeWidth / 2 + SIBLING_SPACING * 2;
    }
    positionUnits(root, currentRootX, PADDING_TOP);
  });
}

function calculateSubtreeWidth(unit) {
  if (unit.childrenUnits.length === 0) {
    unit.subtreeWidth = unit.unitWidth;
    return unit.subtreeWidth;
  }

  let childrenWidth = 0;
  unit.childrenUnits.forEach((child, index) => {
    childrenWidth += calculateSubtreeWidth(child);
    if (index > 0) childrenWidth += SIBLING_SPACING;
  });

  unit.subtreeWidth = Math.max(unit.unitWidth, childrenWidth);
  return unit.subtreeWidth;
}

function positionUnits(unit, centerDirectionX, y) {
  unit.y = y;

  if (unit.childrenUnits.length === 0) {
    unit.x = centerDirectionX - unit.unitWidth / 2;
    return;
  }

  unit.x = centerDirectionX - unit.unitWidth / 2;

  let totalChildrenWidth = 0;
  unit.childrenUnits.forEach((child, index) => {
    totalChildrenWidth += child.subtreeWidth;
    if (index > 0) totalChildrenWidth += SIBLING_SPACING;
  });

  let currentX = centerDirectionX - totalChildrenWidth / 2;
  unit.childrenUnits.forEach(child => {
    const childCenterX = currentX + child.subtreeWidth / 2;
    positionUnits(child, childCenterX, y + GENERATION_HEIGHT);
    currentX += child.subtreeWidth + SIBLING_SPACING;
  });
}

// ==========================================================================
// 3. SVG Rendering
// ==========================================================================

function renderTree() {
  contentGroup.innerHTML = '';

  const linksGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  linksGroup.setAttribute('id', 'links-group');
  contentGroup.appendChild(linksGroup);

  const activeMemberIds = new Set(membersData.map(m => m.id));

  unitsList.forEach(unit => {
    // Spouse connection
    if (unit.type === 'couple') {
      const link = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      link.setAttribute('class', 'link-spouse');
      link.setAttribute('x1', unit.x + NODE_WIDTH);
      link.setAttribute('y1', unit.y + NODE_HEIGHT / 2);
      link.setAttribute('x2', unit.x + NODE_WIDTH + SPOUSE_SPACING);
      link.setAttribute('y2', unit.y + NODE_HEIGHT / 2);
      link.setAttribute('data-unit', unit.id);
      linksGroup.appendChild(link);
    }

    // Parent-child connections
    if (unit.parentUnit) {
      const parentUnit = unit.parentUnit;
      
      let startX, startY;
      if (parentUnit.type === 'couple') {
        startX = parentUnit.x + NODE_WIDTH + SPOUSE_SPACING / 2;
        startY = parentUnit.y + NODE_HEIGHT / 2;
      } else {
        startX = parentUnit.x + NODE_WIDTH / 2;
        startY = parentUnit.y + NODE_HEIGHT;
      }

      let endX, endY;
      const biologicalOffspring = unit.members.find(m => {
        return m.parents && m.parents.some(pId => parentUnit.members.map(pm => pm.id).includes(pId));
      }) || unit.members[0];

      const offspringIdx = unit.members.indexOf(biologicalOffspring);
      if (unit.type === 'couple' && offspringIdx === 1) {
        endX = unit.x + NODE_WIDTH + SPOUSE_SPACING + NODE_WIDTH / 2;
      } else {
        endX = unit.x + NODE_WIDTH / 2;
      }
      endY = unit.y;

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('class', 'link');
      
      const midY = (startY + endY) / 2;
      const dString = `M ${startX},${startY} C ${startX},${midY} ${endX},${midY} ${endX},${endY}`;
      
      path.setAttribute('d', dString);
      path.setAttribute('data-parent', parentUnit.id);
      path.setAttribute('data-child', unit.id);
      linksGroup.appendChild(path);
    }
  });

  const nodesGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  nodesGroup.setAttribute('id', 'nodes-group');
  contentGroup.appendChild(nodesGroup);

  unitsList.forEach(unit => {
    unit.members.forEach((member, index) => {
      const nodeX = unit.x + (index * (NODE_WIDTH + SPOUSE_SPACING));
      const nodeY = unit.y;

      const nodeGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      nodeGroup.setAttribute('class', `node ${member.gender}`);
      nodeGroup.setAttribute('id', `node-${member.id}`);
      nodeGroup.setAttribute('transform', `translate(${nodeX}, ${nodeY})`);
      
      const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      bg.setAttribute('class', 'node-card-bg');
      bg.setAttribute('width', NODE_WIDTH);
      bg.setAttribute('height', NODE_HEIGHT);
      bg.setAttribute('rx', 8);
      bg.setAttribute('filter', 'url(#node-shadow)');
      nodeGroup.appendChild(bg);

      const avatarBg = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      avatarBg.setAttribute('class', 'node-avatar-bg');
      avatarBg.setAttribute('cx', 30);
      avatarBg.setAttribute('cy', 35);
      avatarBg.setAttribute('r', 18);
      nodeGroup.appendChild(avatarBg);

      const avatarText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      avatarText.setAttribute('class', 'node-avatar-text');
      avatarText.setAttribute('x', 30);
      avatarText.setAttribute('y', 40);
      avatarText.setAttribute('text-anchor', 'middle');
      avatarText.setAttribute('font-size', '14px');
      avatarText.setAttribute('font-weight', 'bold');
      
      const character = member.name.length >= 2 ? member.name.charAt(member.name.length - 1) : member.name.charAt(0);
      avatarText.textContent = character;
      nodeGroup.appendChild(avatarText);

      const nameText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      nameText.setAttribute('class', 'node-name');
      nameText.setAttribute('x', 58);
      nameText.setAttribute('y', 30);
      nameText.textContent = member.name;
      nodeGroup.appendChild(nameText);

      const lifespanText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      lifespanText.setAttribute('class', 'node-lifespan');
      lifespanText.setAttribute('x', 58);
      lifespanText.setAttribute('y', 52);
      
      const birthYear = member.birth ? member.birth.substring(0, 4) : '？';
      const deathYear = member.death ? member.death.substring(0, 4) : (member.death === null ? '至今' : '？');
      lifespanText.textContent = `${birthYear} - ${deathYear}`;
      nodeGroup.appendChild(lifespanText);

      const genBadge = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      genBadge.setAttribute('class', 'node-gen-badge');
      genBadge.setAttribute('x', NODE_WIDTH - 28);
      genBadge.setAttribute('y', -6);
      genBadge.setAttribute('width', 22);
      genBadge.setAttribute('height', 14);
      genBadge.setAttribute('rx', 3);
      nodeGroup.appendChild(genBadge);

      const genText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      genText.setAttribute('class', 'node-gen-text');
      genText.setAttribute('x', NODE_WIDTH - 17);
      genText.setAttribute('y', 4);
      genText.setAttribute('text-anchor', 'middle');
      genText.textContent = `${member.generation}世`;
      nodeGroup.appendChild(genText);

      nodeGroup.addEventListener('click', (e) => {
        e.stopPropagation();
        window.selectAndFocusMember(member.id);
      });

      nodeGroup.addEventListener('mouseenter', () => {
        window.hoverMember(member.id);
      });

      nodeGroup.addEventListener('mouseleave', () => {
        window.unhoverMember();
      });

      nodesGroup.appendChild(nodeGroup);
    });
  });
}

// ==========================================================================
// 4. Viewport Interactions (Pan, Zoom & Mobile Pinch-to-zoom)
// ==========================================================================

function updateTransform() {
  contentGroup.setAttribute('transform', `translate(${translateX}, ${translateY}) scale(${scale})`);
}

viewport.addEventListener('mousedown', (e) => {
  if (e.button !== 0 || currentView !== 'chart') return;
  isDragging = true;
  viewport.style.cursor = 'grabbing';
  startDragX = e.clientX - translateX;
  startDragY = e.clientY - translateY;
});

window.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  translateX = e.clientX - startDragX;
  translateY = e.clientY - startDragY;
  updateTransform();
});

window.addEventListener('mouseup', () => {
  if (isDragging) {
    isDragging = false;
    viewport.style.cursor = 'grab';
  }
});

viewport.addEventListener('wheel', (e) => {
  if (currentView !== 'chart') return;
  e.preventDefault();
  
  const rect = svgElement.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;

  const zoomFactor = e.deltaY < 0 ? 1.15 : 0.85;
  const newScale = Math.min(Math.max(scale * zoomFactor, 0.05), 4); // lowered min scale to allow fitting large tree

  translateX = mouseX - (mouseX - translateX) * (newScale / scale);
  translateY = mouseY - (mouseY - translateY) * (newScale / scale);
  scale = newScale;

  updateTransform();
}, { passive: false });

viewport.addEventListener('touchstart', (e) => {
  if (currentView !== 'chart') return;
  if (e.touches.length === 1) {
    isDragging = true;
    startDragX = e.touches[0].clientX - translateX;
    startDragY = e.touches[0].clientY - translateY;
  } else if (e.touches.length === 2) {
    isDragging = false;
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    initialPinchDistance = Math.sqrt(dx * dx + dy * dy);
    initialScale = scale;
    
    pinchCenterX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
    pinchCenterY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
  }
}, { passive: true });

viewport.addEventListener('touchmove', (e) => {
  if (currentView !== 'chart') return;
  if (e.touches.length === 1 && isDragging) {
    translateX = e.touches[0].clientX - startDragX;
    translateY = e.touches[0].clientY - startDragY;
    updateTransform();
  } else if (e.touches.length === 2) {
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    const currentDistance = Math.sqrt(dx * dx + dy * dy);
    
    if (initialPinchDistance > 0) {
      const pinchFactor = currentDistance / initialPinchDistance;
      const newScale = Math.min(Math.max(initialScale * pinchFactor, 0.05), 4);
      
      const rect = svgElement.getBoundingClientRect();
      const originX = pinchCenterX - rect.left;
      const originY = pinchCenterY - rect.top;
      
      translateX = originX - (originX - translateX) * (newScale / scale);
      translateY = originY - (originY - translateY) * (newScale / scale);
      scale = newScale;
      
      updateTransform();
    }
  }
}, { passive: true });

viewport.addEventListener('touchend', () => {
  isDragging = false;
  initialPinchDistance = 0;
});

// Zoom Controls Bindings
document.getElementById('zoom-in-btn').addEventListener('click', () => zoom(1.2));
document.getElementById('zoom-out-btn').addEventListener('click', () => zoom(0.8));
document.getElementById('zoom-reset-btn').addEventListener('click', resetView);
document.getElementById('zoom-fit-btn').addEventListener('click', fitView);

function zoom(factor) {
  const rect = svgElement.getBoundingClientRect();
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const newScale = Math.min(Math.max(scale * factor, 0.05), 4);
  translateX = centerX - (centerX - translateX) * (newScale / scale);
  translateY = centerY - (centerY - translateY) * (newScale / scale);
  scale = newScale;
  
  updateTransform();
}

function resetView() {
  translateX = 0;
  translateY = 0;
  scale = 1;
  updateTransform();
}

function fitView() {
  const bbox = contentGroup.getBBox();
  if (bbox.width === 0 || bbox.height === 0) return;

  const rect = svgElement.getBoundingClientRect();
  const pad = 24;
  
  const scaleX = (rect.width - pad * 2) / bbox.width;
  const scaleY = (rect.height - pad * 2) / bbox.height;
  
  scale = Math.min(scaleX, scaleY, 1.1);
  
  translateX = (rect.width - bbox.width * scale) / 2 - bbox.x * scale;
  translateY = (rect.height - bbox.height * scale) / 2 - bbox.y * scale;

  updateTransform();
}

function centerOn(x, y) {
  const rect = svgElement.getBoundingClientRect();
  const viewportCenterX = rect.width / 2;
  const viewportCenterY = rect.height / 2;

  contentGroup.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
  
  translateX = viewportCenterX - x * scale;
  translateY = viewportCenterY - y * scale;
  updateTransform();

  setTimeout(() => {
    contentGroup.style.transition = 'none';
  }, 500);
}

// ==========================================================================
// 5. Search Engine
// ==========================================================================

searchInput.addEventListener('input', (e) => {
  const query = e.target.value.trim().toLowerCase();
  
  if (query.length === 0) {
    clearSearchBtn.style.display = 'none';
    suggestionsPanel.classList.add('hidden');
    return;
  }

  clearSearchBtn.style.display = 'block';

  const matches = membersData.filter(m => {
    return m.name.toLowerCase().includes(query) || 
           `${m.generation}世`.includes(query) ||
           (m.generation + "").includes(query);
  });

  renderSuggestions(matches);
});

clearSearchBtn.addEventListener('click', () => {
  searchInput.value = '';
  clearSearchBtn.style.display = 'none';
  suggestionsPanel.classList.add('hidden');
  clearHighlights();
});

function renderSuggestions(matches) {
  if (matches.length === 0) {
    suggestionsPanel.innerHTML = '<div class="suggestion-item"><span class="suggestion-name">查無此成員</span></div>';
    suggestionsPanel.classList.remove('hidden');
    return;
  }

  suggestionsPanel.innerHTML = '';
  matches.slice(0, 6).forEach(member => {
    const item = document.createElement('div');
    item.className = 'suggestion-item';
    item.innerHTML = `
      <span class="suggestion-name">${member.name}</span>
      <span class="suggestion-gen">${member.generation}世</span>
    `;

    item.addEventListener('click', () => {
      suggestionsPanel.classList.add('hidden');
      searchInput.value = member.name;
      
      if (currentView === 'chart') {
        highlightAndCenterNode(member.id);
      } else {
        // Expand parent wrappers in List View
        expandPathInListView(member.id);
        highlightListNodeRow(member.id);
      }
      selectMember(member.id, true);
    });

    suggestionsPanel.appendChild(item);
  });
  suggestionsPanel.classList.remove('hidden');
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-container')) {
    suggestionsPanel.classList.add('hidden');
  }
});

function highlightAndCenterNode(memberId) {
  clearHighlights();
  const node = document.getElementById(`node-${memberId}`);
  if (node) {
    node.classList.add('highlighted');
    
    const unitId = unitMap.get(memberId);
    const unit = unitsList.find(u => u.id === unitId);
    if (unit) {
      const idx = unit.members.findIndex(m => m.id === memberId);
      const nx = unit.x + idx * (NODE_WIDTH + SPOUSE_SPACING) + NODE_WIDTH / 2;
      const ny = unit.y + NODE_HEIGHT / 2;
      
      if (window.innerWidth < 768) {
        scale = 0.85;
      }
      centerOn(nx, ny);
    }
  }
}

function expandPathInListView(memberId) {
  const member = memberMap.get(memberId);
  if (!member) return;
  
  // Recursively open all parents
  let parents = member.parents || [];
  parents.forEach(pId => {
    const wrapper = document.getElementById(`children-ul-${pId}`);
    if (wrapper && wrapper.classList.contains('collapsed')) {
      wrapper.classList.remove('collapsed');
      // Update button to "-"
      const row = document.querySelector(`.tree-node-row[data-id="${pId}"]`);
      if (row) {
        const btn = row.querySelector('.tree-toggle-btn');
        if (btn) btn.textContent = '-';
      }
    }
    expandPathInListView(pId);
  });
}

function highlightListNodeRow(memberId) {
  document.querySelectorAll('.tree-node-row.selected').forEach(r => r.classList.remove('selected'));
  const row = document.querySelector(`.tree-node-row[data-id="${memberId}"]`);
  if (row) {
    row.classList.add('selected');
    row.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function clearHighlights() {
  document.querySelectorAll('.node.highlighted').forEach(n => {
    n.classList.remove('highlighted');
  });
}

// ==========================================================================
// 6. Member Detail Sidebar/Drawer & Breadcrumbs
// ==========================================================================

// Breadcrumbs & Selection Helpers
function updateBreadcrumbs(memberId) {
  const breadcrumbBar = document.getElementById('breadcrumb-bar');
  const breadcrumbContent = document.getElementById('breadcrumb-content');
  if (!breadcrumbBar || !breadcrumbContent) return;

  if (!memberId) {
    breadcrumbContent.innerHTML = '';
    breadcrumbBar.classList.add('hidden');
    updateFocusLineageBar(null); // Hide local lineage context
    return;
  }

  const paths = getAncestorPaths(memberId);
  if (!paths || paths.length === 0) {
    breadcrumbBar.classList.add('hidden');
    return;
  }

  const path = [...paths[0]].reverse(); // G1 -> selectedMember

  // Slice path to only show G1 to G(N-2) in the black bar
  const breadcrumbPath = path.slice(0, path.length - 2);

  if (breadcrumbPath.length === 0) {
    breadcrumbContent.innerHTML = '';
    breadcrumbBar.classList.add('hidden');
    updateFocusLineageBar(memberId);
    return;
  }

  breadcrumbBar.classList.remove('hidden');

  let html = '';
  breadcrumbPath.forEach((mId, idx) => {
    const m = memberMap.get(mId);
    if (!m) return;

    const isLast = idx === breadcrumbPath.length - 1;
    const iconName = 'folder';
    const itemClass = 'breadcrumb-item';
    
    html += `
      <span class="${itemClass}" onclick="window.selectAndFocusMember('${m.id}')">
        <i data-lucide="${iconName}" class="breadcrumb-icon"></i>
        ${m.name} (${m.generation}世)
      </span>
    `;
    if (!isLast) {
      html += `<span class="breadcrumb-separator">></span>`;
    }
  });

  breadcrumbContent.innerHTML = html;
  lucide.createIcons();

  // Update local lineage context block (上一代 -> 這一代)
  updateFocusLineageBar(memberId);
}

function updateFocusLineageBar(memberId) {
  const focusBar = document.getElementById('focus-lineage-bar');
  const focusContent = document.getElementById('focus-lineage-content');
  if (!focusBar || !focusContent) return;

  if (!memberId) {
    focusBar.classList.add('hidden');
    return;
  }

  const member = memberMap.get(memberId);
  if (!member) {
    focusBar.classList.add('hidden');
    return;
  }

  const parentId = member.parents && member.parents[0];
  
  let parent = null;
  let siblings = [];

  if (parentId) {
    parent = memberMap.get(parentId);
    siblings = rawMembersData.filter(m => m.parents && m.parents.includes(parentId));
  } else {
    parent = member;
    siblings = rawMembersData.filter(m => m.parents && m.parents.includes(member.id));
  }

  if (!parent) {
    focusBar.classList.add('hidden');
    return;
  }

  let html = '';

  // Left Parent Block
  html += `
    <div class="focus-parent-side ${parentActiveClass}" onclick="window.selectAndFocusMember('${parent.id}')">
      <i data-lucide="user" class="focus-icon parent-icon"></i>
      <span class="focus-name">${parent.name}</span>
      <span class="focus-gen">${parent.generation}世</span>
    </div>
  `;

  // Arrow Separator
  html += `
    <div class="focus-arrow">
      <i data-lucide="arrow-right"></i>
    </div>
  `;

  // Right Children/Siblings Block
  html += `
    <div class="focus-children-side">
  `;

  siblings.forEach(sib => {
    const isActive = sib.id === memberId;
    const activeClass = isActive ? 'active-focus' : '';
    html += `
      <div class="focus-child-item ${activeClass}" onclick="window.selectAndFocusMember('${sib.id}')">
        <i data-lucide="user" class="focus-icon child-icon"></i>
        <span class="focus-name">${sib.name}</span>
        <span class="focus-gen">${sib.generation}世</span>
      </div>
    `;
  });

  html += `
    </div>
  `;

  focusContent.innerHTML = html;
  focusBar.classList.remove('hidden');
  lucide.createIcons();
}

window.clearSelection = function() {
  if (currentView === 'chart') {
    document.querySelectorAll('.node.selected').forEach(n => n.classList.remove('selected'));
  } else {
    document.querySelectorAll('.tree-node-row.selected').forEach(r => r.classList.remove('selected'));
  }
  selectedNodeId = null;
  clearHighlights();
  clearPathHighlight();
  updateBreadcrumbs(null);
};

window.hoverMember = function(memberId) {
  updateBreadcrumbs(memberId);
};

window.unhoverMember = function() {
  updateBreadcrumbs(selectedNodeId);
};

function selectMember(memberId) {
  if (currentView === 'chart') {
    document.querySelectorAll('.node.selected').forEach(n => n.classList.remove('selected'));
    const node = document.getElementById(`node-${memberId}`);
    if (node) node.classList.add('selected');
  } else {
    document.querySelectorAll('.tree-node-row.selected').forEach(r => r.classList.remove('selected'));
    const row = document.querySelector(`.tree-node-row[data-id="${memberId}"]`);
    if (row) row.classList.add('selected');
  }

  selectedNodeId = memberId;
  const member = memberMap.get(memberId);
  if (!member) return;

  // Update breadcrumb lineage path
  updateBreadcrumbs(memberId);
}

window.selectAndFocusMember = function(memberId) {
  if (currentView === 'chart') {
    highlightAndCenterNode(memberId);
  } else {
    expandPathInListView(memberId);
    highlightListNodeRow(memberId);
  }
  selectMember(memberId);
};

function formatDate(dateStr) {
  if (!dateStr) return '？';
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    return `${parts[0]}年${parseInt(parts[1])}月${parseInt(parts[2])}日`;
  }
  return dateStr;
}

// ==========================================================================
// 7. Kinship Relationship Calculator (BFS-based path + Chinese rules)
// ==========================================================================

function populateSelects() {
  const sorted = [...membersData].sort((a, b) => {
    if (a.generation !== b.generation) return a.generation - b.generation;
    return a.name.localeCompare(b.name, 'zh-TW');
  });

  memberASelect.innerHTML = '<option value="" disabled selected>選擇起點成員...</option>';
  memberBSelect.innerHTML = '<option value="" disabled selected>選擇目標成員...</option>';

  sorted.forEach(m => {
    const optA = document.createElement('option');
    optA.value = m.id;
    optA.textContent = `${m.name} (${m.generation}世)`;
    memberASelect.appendChild(optA);

    const optB = document.createElement('option');
    optB.value = m.id;
    optB.textContent = `${m.name} (${m.generation}世)`;
    memberBSelect.appendChild(optB);
  });
}

function getAncestorPaths(id, currentPath = []) {
  const person = memberMap.get(id);
  const newPath = [...currentPath, id];
  if (!person || !person.parents || person.parents.length === 0) {
    return [newPath];
  }
  let paths = [];
  person.parents.forEach(pId => {
    if (memberMap.has(pId)) {
      paths = paths.concat(getAncestorPaths(pId, newPath));
    }
  });
  return paths;
}

function calculateRelationship(idA, idB) {
  if (idA === idB) return { relation: "自己", path: [idA] };

  const personA = memberMap.get(idA);
  const personB = memberMap.get(idB);
  if (!personA || !personB) return null;

  if (personA.spouses.includes(idB)) {
    return { 
      relation: personB.gender === 'male' ? '丈夫' : '妻子',
      path: [idA, idB]
    };
  }

  const pathsA = getAncestorPaths(idA);
  const pathsB = getAncestorPaths(idB);
  
  let bestLCA = null;
  let bestPathA = null;
  let bestPathB = null;
  let minDistance = Infinity;

  for (const pathA of pathsA) {
    for (const pathB of pathsB) {
      const common = pathA.filter(id => pathB.includes(id));
      if (common.length > 0) {
        const lca = common[0];
        const distA = pathA.indexOf(lca);
        const distB = pathB.indexOf(lca);
        const totalDist = distA + distB;
        if (totalDist < minDistance) {
          minDistance = totalDist;
          bestLCA = lca;
          bestPathA = pathA.slice(0, distA + 1);
          bestPathB = pathB.slice(0, distB + 1);
        }
      }
    }
  }

  if (bestLCA) {
    const dA = bestPathA.length - 1;
    const dB = bestPathB.length - 1;
    const lcaNode = memberMap.get(bestLCA);

    const fullPath = [...bestPathA];
    for (let i = bestPathB.length - 2; i >= 0; i--) {
      fullPath.push(bestPathB[i]);
    }

    const relation = determineBloodRelationship(personA, personB, dA, dB, bestPathA, bestPathB, lcaNode);
    return { relation, path: fullPath };
  }

  for (const spouseIdB of personB.spouses) {
    const bloodRel = calculateRelationship(idA, spouseIdB);
    if (bloodRel) {
      const mappedSpouseRel = getSpouseRelationName(bloodRel.relation, personB.gender);
      return {
        relation: mappedSpouseRel,
        path: [...bloodRel.path, idB]
      };
    }
  }

  for (const spouseIdA of personA.spouses) {
    const bloodRel = calculateRelationship(spouseIdA, idB);
    if (bloodRel) {
      const marriedGender = personA.gender;
      const mappedSpouseRel = getInLawRelationName(bloodRel.relation, marriedGender);
      return {
        relation: mappedSpouseRel,
        path: [idA, ...bloodRel.path]
      };
    }
  }

  return { relation: "遠親 / 無直系關係", path: [idA, idB] };
}

function determineBloodRelationship(A, B, dA, dB, pathA, pathB, LCA) {
  const parentNodeA = dA >= 1 ? memberMap.get(pathA[1]) : null;
  const parentNodeB = dB >= 1 ? memberMap.get(pathB[1]) : null;
  const gparentNodeA = dA >= 2 ? memberMap.get(pathA[2]) : null;
  const gparentNodeB = dB >= 2 ? memberMap.get(pathB[2]) : null;

  if (dB === 0) {
    if (dA === 1) return B.gender === 'male' ? '父親' : '母親';
    if (dA === 2) {
      if (parentNodeA.gender === 'male') return B.gender === 'male' ? '祖父' : '祖母';
      return B.gender === 'male' ? '外祖父' : '外祖母';
    }
    if (dA === 3) {
      const isPaternal = parentNodeA.gender === 'male' && gparentNodeA.gender === 'male';
      if (isPaternal) return B.gender === 'male' ? '曾祖父' : '曾祖母';
      return B.gender === 'male' ? '外曾祖父' : '外曾祖母';
    }
    return `${dA}代前祖輩 (${B.gender === 'male' ? '男' : '女'})`;
  }

  if (dA === 0) {
    if (dB === 1) return B.gender === 'male' ? '兒子' : '女兒';
    if (dB === 2) {
      if (parentNodeB.gender === 'male') return B.gender === 'male' ? '孫子' : '孫女';
      return B.gender === 'male' ? '外孫' : '外孫女';
    }
    if (dB === 3) {
      const isPaternal = parentNodeB.gender === 'male' && gparentNodeB.gender === 'male';
      if (isPaternal) return B.gender === 'male' ? '曾孫' : '曾孫女';
      return B.gender === 'male' ? '外曾孫' : '外曾孫女';
    }
    return `${dB}代後晚輩`;
  }

  if (dA === 1 && dB === 1) {
    const isOlder = compareAge(B, A);
    if (B.gender === 'male') return isOlder ? '哥哥' : '弟弟';
    return isOlder ? '姊姊' : '妹妹';
  }

  if (dA === 2 && dB === 1) {
    if (parentNodeA.gender === 'male') {
      if (B.gender === 'male') {
        return compareAge(B, parentNodeA) ? '伯父' : '叔叔';
      }
      return '姑姑';
    } else {
      return B.gender === 'male' ? '舅舅' : '阿姨';
    }
  }

  if (dA === 1 && dB === 2) {
    const isBrotherChild = parentNodeB.gender === 'male';
    if (isBrotherChild) return B.gender === 'male' ? '姪子' : '姪女';
    return B.gender === 'male' ? '外甥' : '外甥女';
  }

  if (dA === 2 && dB === 2) {
    const isPaternalCousin = parentNodeA.gender === 'male' && parentNodeB.gender === 'male';
    const prefix = isPaternalCousin ? '堂' : '表';
    const isOlder = compareAge(B, A);
    
    if (B.gender === 'male') return prefix + (isOlder ? '哥' : '弟');
    return prefix + (isOlder ? '姐' : '妹');
  }

  if (dA === 3 && dB === 1) {
    if (gparentNodeA.gender === 'male') {
      if (B.gender === 'male') {
        return compareAge(B, gparentNodeA) ? '伯公' : '叔公';
      }
      return '姑婆';
    } else {
      return B.gender === 'male' ? '舅公' : '姨婆';
    }
  }

  if (dA === 1 && dB === 3) {
    const prefix = parentNodeB.gender === 'male' ? '姪' : '外甥';
    return prefix + (B.gender === 'male' ? '孫' : '孫女');
  }

  if (dA === 3 && dB === 2) {
    const cousinRel = determineBloodRelationship(parentNodeA, B, dA - 1, dB, pathA.slice(1), pathB, LCA);
    if (cousinRel.startsWith('堂') || cousinRel.startsWith('表')) {
      const prefix = cousinRel.substring(0, 1);
      if (parentNodeA.gender === 'male') {
        if (B.gender === 'male') {
          return prefix + (compareAge(B, parentNodeA) ? '伯' : '叔');
        }
        return prefix + '姑';
      } else {
        return B.gender === 'male' ? prefix + '舅' : prefix + '姨';
      }
    }
  }

  const genGap = dA - dB;
  if (genGap > 0) {
    return `${genGap}輩長輩`;
  } else if (genGap < 0) {
    return `${Math.abs(genGap)}輩晚輩`;
  }
  return '同輩親戚';
}

function compareAge(nodeA, nodeB) {
  if (nodeA.birth && nodeB.birth) {
    return nodeA.birth < nodeB.birth;
  }
  return nodeA.id < nodeB.id;
}

function getSpouseRelationName(bloodRel, spouseGender) {
  const map = {
    '父親': '母親',
    '母親': '父親',
    '哥哥': '嫂嫂',
    '弟弟': '弟媳',
    '姊姊': '姊夫',
    '妹妹': '妹婿',
    '叔叔': '嬸嬸',
    '伯父': '伯母',
    '姑姑': '姑丈',
    '舅舅': '舅媽',
    '阿姨': '姨丈',
    '堂哥': '堂嫂',
    '堂弟': '堂弟媳',
    '表哥': '表嫂',
    '表弟': '表弟媳',
    '堂姐': '堂姐夫',
    '表姐': '表姐夫',
    '堂妹': '堂妹婿',
    '表妹': '表妹婿',
    '兒子': '兒媳',
    '女兒': '女婿',
    '叔公': '嬸婆',
    '伯公': '姆婆',
    '舅公': '舅婆',
    '姨公': '姨婆',
    '姑婆': '姑丈公'
  };
  return map[bloodRel] || `配偶 (${spouseGender === 'male' ? '夫' : '婦'})`;
}

function getInLawRelationName(bloodRel, spouseGender) {
  if (spouseGender === 'female') {
    const map = {
      '父親': '公公',
      '母親': '婆婆',
      '哥哥': '大伯',
      '弟弟': '小叔',
      '姊姊': '大姑',
      '妹妹': '小姑',
      '兒子': '兒子',
      '女兒': '女兒'
    };
    return map[bloodRel] || `姻${bloodRel}`;
  } else {
    const map = {
      '父親': '岳父',
      '母親': '岳母',
      '哥哥': '內兄 (大舅子)',
      '弟弟': '內弟 (小舅子)',
      '姊姊': '大姨子',
      '妹妹': '小姨子',
      '兒子': '兒子',
      '女兒': '女兒'
    };
    return map[bloodRel] || `姻${bloodRel}`;
  }
}

// ==========================================================================
// 8. Collapsible Lineage List View Renderer
// ==========================================================================

function renderListView() {
  listViewContentRoot.innerHTML = '';
  
  // Find roots in filtered membersData
  const activeRootIds = new Set(rootUnits.flatMap(u => u.members.map(m => m.id)));
  const roots = membersData.filter(m => activeRootIds.has(m.id));

  if (roots.length === 0) {
    listViewContentRoot.innerHTML = '<div class="detail-placeholder"><p>查無世系資料</p></div>';
    return;
  }

  const ul = document.createElement('ul');
  ul.className = 'tree-level';

  roots.forEach(root => {
    ul.innerHTML += buildListTreeHTML(root.id);
  });

  listViewContentRoot.appendChild(ul);
}

function buildListTreeHTML(memberId) {
  const member = memberMap.get(memberId);
  if (!member) return '';
  
  // Find children that are currently in the filtered membersData
  const activeMemberIds = new Set(membersData.map(m => m.id));
  const children = rawMembersData.filter(m => m.parents && m.parents.includes(memberId) && activeMemberIds.has(m.id));
  const hasChildren = children.length > 0;
  
  // G7 major branch progenitors default to collapsed in overall view
  const isG7Progenitor = memberId === 'm15' || memberId === 'm17' || memberId === 'm18';
  const shouldCollapse = false; // Expand all by default
  const collapsedClass = shouldCollapse ? 'collapsed' : '';
  const toggleChar = shouldCollapse ? '+' : '-';
  
  let html = `<li class="tree-item-container">`;
  
  html += `
    <div class="tree-node-row" data-id="${member.id}" onclick="selectListNodeRow('${member.id}')" onmouseenter="window.hoverMember('${member.id}')" onmouseleave="window.unhoverMember()">
      <div class="tree-node-left">
        ${hasChildren ? `<button class="tree-toggle-btn" onclick="toggleListNode('${member.id}', event)">${toggleChar}</button>` : '<span style="width:18px;"></span>'}
        <span class="tree-node-name">${member.name}</span>
        <span class="tree-node-badge ${member.gender}">${member.generation}世</span>
        <span class="tree-node-lifespan">(${member.birth ? member.birth.substring(0, 4) : '？'} - ${member.death ? member.death.substring(0, 4) : (member.death === null ? '至今' : '？')})</span>
      </div>
    </div>
  `;
  
  if (hasChildren) {
    html += `<ul class="tree-level tree-children-wrapper ${collapsedClass}" id="children-ul-${member.id}">`;
    children.forEach(child => {
      html += buildListTreeHTML(child.id);
    });
    html += `</ul>`;
  }
  
  html += `</li>`;
  return html;
}

// Global scope helpers for list view toggles
window.toggleListNode = function(memberId, event) {
  event.stopPropagation();
  const wrapper = document.getElementById(`children-ul-${memberId}`);
  const btn = event.target;
  
  if (wrapper) {
    wrapper.classList.toggle('collapsed');
    const isCollapsed = wrapper.classList.contains('collapsed');
    btn.textContent = isCollapsed ? '+' : '-';
  }
};

window.selectListNodeRow = function(memberId) {
  highlightListNodeRow(memberId);
  selectMember(memberId);
};

// ==========================================================================
// 9. Branch Filtering Engine
// ==========================================================================

function filterDataByBranch(branchRootId) {
  if (branchRootId === 'all') {
    membersData = [...rawMembersData];
  } else {
    // 1. Gather all descendants of the branch root
    const descendantIds = new Set();
    getDescendantIds(branchRootId, descendantIds);

    // 2. Gather all ancestors of the branch root to keep the lineage path visible
    const ancestorIds = new Set();
    getAncestorIds(branchRootId, ancestorIds);

    // Combine both sets
    const combinedIds = new Set([...descendantIds, ...ancestorIds]);

    // 3. Filter members
    membersData = rawMembersData.filter(m => combinedIds.has(m.id));
  }

  // Recalculate tree layout
  buildLayoutUnits();
  calculateLayout();
  renderTree();
  
  // Recalculate selects & list view
  populateSelects();
  renderListView();

  // Reset viewport zoom to fit the new narrower layout
  if (currentView === 'chart') {
    setTimeout(fitView, 100);
  }
}

function getDescendantIds(id, set) {
  set.add(id);
  const member = memberMap.get(id);
  if (member && member.children) {
    member.children.forEach(cId => {
      if (memberMap.has(cId) && !set.has(cId)) {
        getDescendantIds(cId, set);
      }
    });
  }
}

function getAncestorIds(id, set) {
  set.add(id);
  const member = memberMap.get(id);
  if (member && member.parents) {
    member.parents.forEach(pId => {
      if (memberMap.has(pId) && !set.has(pId)) {
        getAncestorIds(pId, set);
      }
    });
  }
}

// ==========================================================================
// 10. Event Handlers & Modal Triggers
// ==========================================================================

function setupEventHandlers() {
  // Modal Calculator triggers
  openCalcBtn.addEventListener('click', () => {
    calculatorModal.classList.remove('hidden');
    calcResultContainer.classList.add('hidden');
    memberASelect.value = "";
    memberBSelect.value = "";
  });

  closeCalcBtn.addEventListener('click', () => {
    calculatorModal.classList.add('hidden');
    clearPathHighlight();
  });

  calculatorModal.addEventListener('click', (e) => {
    if (e.target === calculatorModal) {
      calculatorModal.classList.add('hidden');
      clearPathHighlight();
    }
  });

  // View Segmented Controls
  toggleChartBtn.addEventListener('click', () => {
    if (currentView === 'chart') return;
    currentView = 'chart';
    
    toggleChartBtn.classList.add('active');
    toggleListBtn.classList.remove('active');
    
    viewport.classList.remove('hidden');
    canvasControls.classList.remove('hidden');
    listViewViewport.classList.add('hidden');
    
    // Fit SVG viewport
    setTimeout(fitView, 100);
  });

  toggleListBtn.addEventListener('click', () => {
    if (currentView === 'list') return;
    currentView = 'list';
    
    toggleListBtn.classList.add('active');
    toggleChartBtn.classList.remove('active');
    
    viewport.classList.add('hidden');
    canvasControls.classList.add('hidden');
    listViewViewport.classList.remove('hidden');
    
    renderListView();
  });

  // Branch Selector Dropdown Trigger
  branchSelect.addEventListener('change', (e) => {
    filterDataByBranch(e.target.value);
  });

  // Calculate Button
  calculateBtn.addEventListener('click', () => {
    const idA = memberASelect.value;
    const idB = memberBSelect.value;

    if (!idA || !idB) {
      alert("請先選擇起點與目標成員！");
      return;
    }

    const result = calculateRelationship(idA, idB);
    
    if (result) {
      calcResultValue.textContent = result.relation;
      
      const pathNames = result.path.map(id => {
        const m = memberMap.get(id);
        return m ? m.name : '？';
      });
      
      calcResultPath.innerHTML = pathNames.map((name, index) => {
        if (index === pathNames.length - 1) {
          return `<strong style="color:var(--accent-gold-hover)">${name}</strong>`;
        }
        return `<span>${name}</span> <i data-lucide="chevrons-right" style="width:12px; height:12px; vertical-align:middle; margin:0 4px; color:var(--text-muted);"></i>`;
      }).join(' ');

      calcResultContainer.classList.remove('hidden');
      lucide.createIcons();

      if (currentView === 'chart') {
        highlightCalculatedPath(result.path);
      }
    } else {
      calcResultValue.textContent = "無法計算關係";
      calcResultPath.textContent = "";
      calcResultContainer.classList.remove('hidden');
    }
  });

  // SVG click clears selection
  svgElement.addEventListener('click', () => {
    window.clearSelection();
  });
}

function highlightCalculatedPath(pathNodeIds) {
  clearPathHighlight();

  pathNodeIds.forEach(id => {
    const node = document.getElementById(`node-${id}`);
    if (node) {
      node.classList.add('highlighted');
    }
  });

  for (let i = 0; i < pathNodeIds.length - 1; i++) {
    const id1 = pathNodeIds[i];
    const id2 = pathNodeIds[i+1];

    const unitId1 = unitMap.get(id1);
    const unitId2 = unitMap.get(id2);

    if (unitId1 === unitId2) {
      const link = document.querySelector(`.link-spouse[data-unit="${unitId1}"]`);
      if (link) link.classList.add('highlighted');
    } else {
      const link = document.querySelector(
        `.link[data-parent="${unitId1}"][data-child="${unitId2}"], .link[data-parent="${unitId2}"][data-child="${unitId1}"]`
      );
      if (link) link.classList.add('highlighted');
    }
  }
}

function clearPathHighlight() {
  document.querySelectorAll('.link.highlighted, .link-spouse.highlighted').forEach(link => {
    link.classList.remove('highlighted');
  });
  clearHighlights();
}

// Start Application
window.addEventListener('DOMContentLoaded', init);
