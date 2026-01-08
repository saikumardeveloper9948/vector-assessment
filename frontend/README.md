# Frontend User Manual - Pipeline Builder

Complete user guide for the Pipeline Builder frontend application. Learn how to use the visual interface to create, configure, and validate DAG pipelines.

## 📋 Table of Contents

- [Getting Started](#getting-started)
- [User Interface Overview](#user-interface-overview)
- [Complete User Workflow](#complete-user-workflow)
- [Node Types Reference](#node-types-reference)
- [Step-by-Step Examples](#step-by-step-examples)
- [Tips and Best Practices](#tips-and-best-practices)
- [Troubleshooting](#troubleshooting)

---

## 🚀 Getting Started

### Prerequisites

- Node.js 14+ and npm installed
- Backend server running on `http://localhost:8000`
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Browser automatically opens** to `http://localhost:3000`

### First Launch

When you first open the application, you'll see:

- **Top Section:** Node Palette with 9 draggable node buttons
- **Center Section:** Large white canvas area (empty initially)
- **Bottom Section:** "Submit Pipeline" button (disabled until nodes are added)
- **Left Side:** Zoom controls (+, -, fit to screen, lock)
- **Bottom Right:** Minimap (overview of entire canvas)

---

## 🖥️ User Interface Overview

### Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│                    NODE PALETTE                         │
│  [Input] [LLM] [Output] [Text] [Condition] [Math] ...   │
├─────────────────────────────────────────────────────────┤
│                                                          │
│                    CANVAS AREA                          │
│                                                          │
│              (Drag nodes here)                           │
│                                                          │
│                                                          │
├─────────────────────────────────────────────────────────┤
│              [Submit Pipeline Button]                   │
└─────────────────────────────────────────────────────────┘
```

### Interface Components

#### 1. Node Palette (Top)
- **Location:** Top of the screen
- **Purpose:** Source of all available nodes
- **Contains:** 9 node type buttons:
  - Input, LLM, Output, Text, Condition, Math, Merge, Filter, Transform
- **Interaction:** Click and drag to canvas

#### 2. Canvas Area (Center)
- **Location:** Main center area
- **Purpose:** Workspace for building pipelines
- **Features:**
  - Drag-and-drop support
  - Zoom and pan capabilities
  - Grid background for alignment
  - Node positioning and connection

#### 3. Canvas Controls (Left Side)
- **Zoom In (+):** Magnify canvas view
- **Zoom Out (-):** Reduce canvas view
- **Fit to Screen:** Auto-adjust to show all nodes
- **Lock:** Lock/unlock canvas interactions

#### 4. Minimap (Bottom Right)
- **Purpose:** Overview of entire pipeline
- **Shows:** Scaled-down view of all nodes and connections
- **Use:** Quick navigation for large pipelines

#### 5. Submit Button (Bottom Center)
- **Purpose:** Submit pipeline for validation
- **State:** 
  - Disabled (gray) when no nodes exist
  - Enabled (purple gradient) when nodes are present
- **Action:** Sends pipeline to backend for analysis

---

## 🔄 Complete User Workflow

### End-to-End User Journey

```
┌─────────────────────────────────────────────────────────┐
│              STEP 1: APPLICATION START                  │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  User opens browser to localhost:3000 │
        │  Sees empty canvas with node palette  │
        └───────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  STEP 2: ADD NODES                     │
        │  User drags nodes from palette         │
        │  Drops them onto canvas                │
        └───────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  STEP 3: CONFIGURE NODES               │
        │  User clicks on nodes                  │
        │  Enters configuration values           │
        │  Selects options from dropdowns        │
        └───────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  STEP 4: CONNECT NODES                │
        │  User hovers over output handle       │
        │  Drags to input handle of target      │
        │  Creates animated connection arrow     │
        └───────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  STEP 5: REVIEW PIPELINE              │
        │  User checks connections              │
        │  Verifies node configurations         │
        │  Uses minimap for overview            │
        └───────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  STEP 6: SUBMIT PIPELINE              │
        │  User clicks "Submit Pipeline"        │
        │  Button sends data to backend         │
        └───────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  STEP 7: VIEW RESULTS                  │
        │  Alert popup appears with:             │
        │  - Number of Nodes                     │
        │  - Number of Edges                     │
        │  - Is DAG: Yes/No                      │
        └───────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │  STEP 8: ITERATE (OPTIONAL)            │
        │  User can modify pipeline              │
        │  Add/remove nodes or connections       │
        │  Resubmit for validation               │
        └───────────────────────────────────────┘
```

### Detailed Step-by-Step Instructions

#### Step 1: Adding Nodes to Canvas

1. **Locate Node Palette:**
   - Look at the top of the screen
   - You'll see 9 purple buttons labeled: Input, LLM, Output, Text, Condition, Math, Merge, Filter, Transform

2. **Drag a Node:**
   - Move your mouse over any node button (e.g., "Input")
   - Click and hold the left mouse button
   - Drag the node downward toward the canvas area

3. **Drop the Node:**
   - Position the node where you want it on the canvas
   - Release the mouse button
   - The node appears on the canvas with a purple gradient background

4. **Repeat:**
   - Drag additional nodes as needed
   - Each node gets a unique ID automatically (e.g., `input-1`, `text-2`)

**Visual Guide:**
```
Before Drop:          After Drop:
[Input] ──┐           ┌──────────┐
          │           │  Input   │
          ▼           └──────────┘
    [Canvas]         [Canvas]
```

#### Step 2: Configuring Node Properties

1. **Select a Node:**
   - Click on any node on the canvas
   - The node becomes active (may show a border highlight)

2. **Access Configuration:**
   - Each node type has different configuration options
   - Configuration fields appear inside the node box

3. **Configure Based on Node Type:**

   **Input Node:**
   - **Name:** Enter a name for the input (e.g., "userInput")
   - **Type:** Select from dropdown (Text or File)

   **Text Node:**
   - **Text:** Enter text content
   - Supports variables: `{{variableName}}`
   - Example: "Hello {{input}}, welcome!"

   **Transform Node:**
   - **Transform Type:** Select from dropdown:
     - Uppercase, Lowercase, Capitalize, Trim, Reverse, Parse JSON, Stringify JSON

   **Math Node:**
   - **Operation:** Select from dropdown:
     - Add (+), Subtract (-), Multiply (×), Divide (÷), Power (^), Modulo (%)

   **Filter Node:**
   - **Filter Type:** Select from dropdown:
     - Contains, Equals, Starts With, Ends With, Regex Match

   **Merge Node:**
   - **Merge Type:** Select from dropdown:
     - Concatenate, Join, Zip, Merge Objects

   **Output Node:**
   - **Output Type:** Select from dropdown (Text or Image)

   **LLM Node:**
   - No configuration needed (placeholder node)

   **Condition Node:**
   - Configure condition logic (if applicable)

4. **Changes Save Automatically:**
   - As you type or select, changes are saved immediately
   - No "Save" button needed

#### Step 3: Connecting Nodes

1. **Identify Connection Points:**
   - **Output Handles:** Small circles on the RIGHT side of nodes (source)
   - **Input Handles:** Small circles on the LEFT side of nodes (target)

2. **Create a Connection:**
   - Hover your mouse over an output handle (right side)
   - The cursor changes to indicate you can drag
   - Click and hold the left mouse button
   - Drag toward the target node's input handle (left side)

3. **Complete the Connection:**
   - When you hover over a valid input handle, it highlights
   - Release the mouse button
   - An animated arrow appears connecting the nodes
   - The arrow flows from source to target

4. **Visual Feedback:**
   - Connections are animated (flowing effect)
   - Arrow indicates direction
   - Color: Purple/blue gradient

**Connection Rules:**
- ✅ Output handle → Input handle (valid)
- ❌ Input handle → Output handle (invalid)
- ❌ Output handle → Output handle (invalid)
- ❌ Input handle → Input handle (invalid)

**Example Connection:**
```
┌──────────┐         ┌──────────┐
│  Input   │────────▶│  Output  │
│    ●     │         │  ●       │
└──────────┘         └──────────┘
  (output)           (input)
```

#### Step 4: Managing the Canvas

**Zoom Controls:**
- **Zoom In (+):** Click to magnify canvas
- **Zoom Out (-):** Click to reduce view
- **Fit to Screen:** Click to show all nodes at once
- **Mouse Wheel:** Scroll to zoom in/out

**Panning:**
- Click and drag on empty canvas area to move view
- Useful for navigating large pipelines

**Minimap:**
- Bottom-right corner shows overview
- Click on minimap to jump to that area
- Shows relative positions of all nodes

**Node Manipulation:**
- **Move Node:** Click and drag node body (not handles)
- **Delete Node:** Select node and press Delete key (if supported)
- **Select Multiple:** Hold Shift and click multiple nodes

#### Step 5: Submitting the Pipeline

1. **Verify Pipeline:**
   - Check that all desired nodes are present
   - Verify connections are correct
   - Ensure no unwanted cycles exist (if aiming for DAG)

2. **Click Submit Button:**
   - Locate "Submit Pipeline" button at bottom center
   - Button should be enabled (purple gradient)
   - Click once

3. **Wait for Response:**
   - Button may show loading state (if implemented)
   - Network request sent to backend
   - Processing occurs on server

4. **View Results:**
   - Alert popup appears with results:
     ```
     Pipeline Analysis Results:

     Number of Nodes: X
     Number of Edges: Y
     Is DAG: Yes ✓  (or No ✗)
     ```
   - Click "OK" to dismiss

5. **Interpret Results:**
   - **Number of Nodes:** Count of all nodes on canvas
   - **Number of Edges:** Count of all connections
   - **Is DAG:** 
     - **Yes ✓:** Pipeline is valid (no cycles)
     - **No ✗:** Pipeline contains cycles (invalid)

---

## 📦 Node Types Reference

### 1. Input Node
- **Purpose:** Define data entry point
- **Configuration:**
  - Name: Text field (e.g., "userInput")
  - Type: Dropdown (Text/File)
- **Outputs:** 1 output handle (right side)
- **Color:** Purple gradient
- **Use Case:** Start of pipeline, data source

### 2. LLM Node
- **Purpose:** Large Language Model integration point
- **Configuration:** None (placeholder)
- **Inputs:** 2 input handles (System, Prompt)
- **Outputs:** 1 output handle (Response)
- **Color:** Blue gradient
- **Use Case:** AI/ML processing

### 3. Output Node
- **Purpose:** Define data exit point
- **Configuration:**
  - Output Type: Dropdown (Text/Image)
- **Inputs:** 1 input handle (left side)
- **Outputs:** None
- **Color:** Purple gradient
- **Use Case:** End of pipeline, result destination

### 4. Text Node
- **Purpose:** Text processing with variable substitution
- **Configuration:**
  - Text: Textarea field
  - Supports variables: `{{variableName}}`
- **Inputs:** Dynamic (based on variables in text)
- **Outputs:** 1 output handle
- **Color:** Pink/yellow gradient
- **Use Case:** Text templates, formatting

### 5. Condition Node
- **Purpose:** Conditional logic branching
- **Configuration:** Condition settings
- **Inputs:** 1+ input handles
- **Outputs:** Multiple output handles (true/false paths)
- **Color:** Node-specific gradient
- **Use Case:** Decision making, branching

### 6. Math Node
- **Purpose:** Mathematical operations
- **Configuration:**
  - Operation: Dropdown (Add, Subtract, Multiply, Divide, Power, Modulo)
- **Inputs:** 2 input handles (operands)
- **Outputs:** 1 output handle (result)
- **Color:** Node-specific gradient
- **Use Case:** Calculations, numeric processing

### 7. Merge Node
- **Purpose:** Combine multiple data streams
- **Configuration:**
  - Merge Type: Dropdown (Concatenate, Join, Zip, Merge Objects)
- **Inputs:** Multiple input handles
- **Outputs:** 1 output handle
- **Color:** Node-specific gradient
- **Use Case:** Combining data from multiple sources

### 8. Filter Node
- **Purpose:** Filter data based on conditions
- **Configuration:**
  - Filter Type: Dropdown (Contains, Equals, Starts With, Ends With, Regex Match)
- **Inputs:** 1+ input handles
- **Outputs:** 1 output handle (filtered data)
- **Color:** Node-specific gradient
- **Use Case:** Data filtering, selection

### 9. Transform Node
- **Purpose:** Transform data format/content
- **Configuration:**
  - Transform Type: Dropdown (Uppercase, Lowercase, Capitalize, Trim, Reverse, Parse JSON, Stringify JSON)
- **Inputs:** 1 input handle
- **Outputs:** 1 output handle
- **Color:** Pink/red gradient
- **Use Case:** Data transformation, format conversion

---

## 📝 Step-by-Step Examples

### Example 1: Simple Data Flow Pipeline

**Goal:** Create Input → Transform → Output pipeline

**Steps:**

1. **Add Input Node:**
   - Drag "Input" from palette
   - Drop on canvas (left side)
   - Configure: Name = "data", Type = "Text"

2. **Add Transform Node:**
   - Drag "Transform" from palette
   - Drop on canvas (center)
   - Configure: Transform Type = "Uppercase"

3. **Add Output Node:**
   - Drag "Output" from palette
   - Drop on canvas (right side)
   - Configure: Output Type = "Text"

4. **Connect Nodes:**
   - Connect Input output → Transform input
   - Connect Transform output → Output input

5. **Submit:**
   - Click "Submit Pipeline"
   - Result: 3 nodes, 2 edges, Is DAG: Yes ✓

**Visual Result:**
```
[Input] ──▶ [Transform] ──▶ [Output]
```

### Example 2: Text Processing with Variables

**Goal:** Create Input → Text (with variable) → Output

**Steps:**

1. **Add Input Node:**
   - Drag "Input" node
   - Configure: Name = "name"

2. **Add Text Node:**
   - Drag "Text" node
   - Configure: Text = "Hello {{name}}, welcome to the pipeline!"

3. **Add Output Node:**
   - Drag "Output" node

4. **Connect:**
   - Input → Text (connects to variable handle)
   - Text → Output

5. **Submit:**
   - Click "Submit Pipeline"
   - Result: 3 nodes, 2 edges, Is DAG: Yes ✓

**Note:** Text node automatically creates input handles for each variable (`{{name}}` in this case)

### Example 3: Branching Pipeline (Still a DAG)

**Goal:** One input splits to two outputs

**Steps:**

1. **Add Input Node:**
   - Drag "Input" node

2. **Add Two Output Nodes:**
   - Drag "Output" node (first)
   - Drag "Output" node (second)
   - Position them below input, side by side

3. **Connect:**
   - Input output → First Output input
   - Input output → Second Output input

4. **Submit:**
   - Click "Submit Pipeline"
   - Result: 3 nodes, 2 edges, Is DAG: Yes ✓

**Visual Result:**
```
        [Input]
         /  \
        /    \
  [Output1] [Output2]
```

### Example 4: Complex Processing Pipeline

**Goal:** Input → Filter → Transform → Math → Output

**Steps:**

1. **Add All Nodes:**
   - Input, Filter, Transform, Math, Output

2. **Configure:**
   - Filter: Filter Type = "Contains"
   - Transform: Transform Type = "Uppercase"
   - Math: Operation = "Add"

3. **Connect Sequentially:**
   - Input → Filter → Transform → Math → Output

4. **Submit:**
   - Click "Submit Pipeline"
   - Result: 5 nodes, 4 edges, Is DAG: Yes ✓

### Example 5: Invalid Pipeline (Cycle Detection)

**Goal:** Demonstrate cycle detection

**Steps:**

1. **Add Two Nodes:**
   - Input and Transform nodes

2. **Create Cycle:**
   - Connect Input → Transform
   - Connect Transform → Input (creates cycle!)

3. **Submit:**
   - Click "Submit Pipeline"
   - Result: 2 nodes, 2 edges, Is DAG: No ✗

**Why Invalid:** Pipeline has a cycle (Input → Transform → Input), which violates DAG rules

---

## 💡 Tips and Best Practices

### Pipeline Design

1. **Start Simple:**
   - Begin with 2-3 nodes
   - Test basic connections
   - Gradually add complexity

2. **Plan Your Flow:**
   - Think about data flow direction
   - Identify entry and exit points
   - Consider branching needs

3. **Avoid Cycles:**
   - Remember: DAG = No cycles
   - If you need loops, redesign as sequential steps
   - Use Condition nodes for branching instead

4. **Name Nodes Clearly:**
   - Use descriptive names for Input nodes
   - Makes pipeline easier to understand
   - Helps with debugging

5. **Organize Layout:**
   - Place Input nodes on left
   - Place Output nodes on right
   - Flow left-to-right for readability

### Canvas Management

1. **Use Zoom:**
   - Zoom out for overview
   - Zoom in for detailed work
   - Use "Fit to Screen" to see everything

2. **Leverage Minimap:**
   - Check minimap for overall structure
   - Click minimap to navigate quickly
   - Useful for large pipelines

3. **Clean Up:**
   - Remove unused nodes
   - Keep connections tidy
   - Avoid overlapping nodes

### Configuration Tips

1. **Text Variables:**
   - Use `{{variableName}}` syntax
   - Variable names must match input handles
   - Case-sensitive

2. **Dropdown Selections:**
   - Text color: Black by default, white on hover
   - Select appropriate operation/type
   - Can be changed anytime

3. **Save Work:**
   - Currently no save feature
   - Take screenshots for documentation
   - Rebuild if needed

### Troubleshooting Workflow

1. **Can't Connect Nodes:**
   - Check handle positions (output right, input left)
   - Ensure nodes are close enough
   - Try zooming in

2. **Submit Button Disabled:**
   - Add at least one node
   - Check if nodes are visible on canvas

3. **Unexpected Results:**
   - Verify all connections are correct
   - Check node configurations
   - Review for cycles if DAG validation fails

---

## 🔧 Troubleshooting

### Common Issues

**Problem:** Nodes not appearing when dragged
- **Solution:** Ensure you're dragging from palette to canvas area, not outside

**Problem:** Cannot connect nodes
- **Solution:** 
  - Drag from output handle (right) to input handle (left)
  - Ensure handles are visible (small circles)
  - Try zooming in for precision

**Problem:** Submit button stays disabled
- **Solution:** Add at least one node to the canvas

**Problem:** Configuration changes not saving
- **Solution:** Changes save automatically as you type/select. If not working, refresh page

**Problem:** Canvas is too zoomed in/out
- **Solution:** Use zoom controls (+/-) or "Fit to Screen" button

**Problem:** Can't see all nodes
- **Solution:** 
  - Use "Fit to Screen" button
  - Use minimap to navigate
  - Pan by dragging empty canvas area

**Problem:** Alert shows "Failed to parse pipeline"
- **Solution:**
  - Ensure backend is running on port 8000
  - Check browser console for errors
  - Verify network connectivity

**Problem:** Results show "Is DAG: No" unexpectedly
- **Solution:**
  - Check for cycles in your pipeline
  - Review all connections
  - Ensure flow is unidirectional (no loops back)

### Browser Compatibility

- **Recommended:** Chrome, Firefox, Edge (latest versions)
- **Minimum:** Browsers supporting ES6+ and React 18
- **Not Supported:** Internet Explorer

### Performance Tips

- **Large Pipelines:** May experience slowdown with 50+ nodes
- **Solution:** Break into smaller sub-pipelines
- **Memory:** Close unused browser tabs if experiencing lag

---

## 🎓 Learning Path

### Beginner
1. Start with Example 1 (Simple Data Flow)
2. Practice adding and connecting nodes
3. Submit and review results

### Intermediate
1. Try Example 2 (Text with Variables)
2. Experiment with different node types
3. Create branching pipelines

### Advanced
1. Build complex multi-step pipelines
2. Use all 9 node types
3. Optimize pipeline structure
4. Understand DAG validation logic

---

## 📞 Support

For issues or questions:
1. Check this user manual
2. Review browser console for errors
3. Verify backend is running
4. Check network tab for API requests

---

## 🎯 Quick Reference

### Keyboard Shortcuts
- **Delete:** Remove selected node (if supported)
- **Scroll Wheel:** Zoom in/out
- **Click + Drag (empty canvas):** Pan view

### Mouse Actions
- **Click + Drag (node):** Move node
- **Click + Drag (handle):** Create connection
- **Click (node):** Select/configure node
- **Click (empty canvas):** Deselect

### Visual Indicators
- **Purple Gradient:** Input/Output nodes
- **Blue Gradient:** LLM node
- **Pink/Yellow Gradient:** Text node
- **Animated Arrow:** Active connection
- **Small Circles:** Connection handles

---

**Happy Pipeline Building! 🚀**
