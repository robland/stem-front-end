<template>
  <router-view />
</template>
<style>
  * {
      box-sizing: border-box;
      font-family: 'Inter', sans-serif;
  }
  body { margin: 0; background: #f4f6f9; }

  .layout { display: flex; min-height: 100vh; }

  /* ===== Sidebar ===== */

  /*
  .sidebar {
    width: 260px;
    background: #ffffff;
    padding: 20px;
    // border-right: 1px solid #e5e7eb;
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.05);
    height: fit-content;
    transition: transform 0.3s ease;
  }
  */

  .logo {
    font-weight: 700;
    font-size: 18px;
    margin-bottom: 30px;
  }

  .upload-box {
    margin-bottom: 25px;
  }

  .title {
    font-size: 13px;
    text-transform: uppercase;
    color: #6b7280;
    margin-bottom: 10px;
  }

  .menu { list-style: none; padding: 0; }

  .menu-item {
    width: 100%;
    padding: 10px;
    border-radius: 8px;
    border: none;
    background: transparent;
    cursor: pointer;
    font-size: 14px;
    transition: background 0.2s ease;
  }

  .menu-item:hover { background: #f3f4f6; }
  .menu-item.active { background: #2563eb; color: white; }

  /* ===== Content ===== */

  .content { flex: 1; padding: 25px; }

  .card {
    background: white;
    border-radius: 12px;
    padding: 25px;
    margin-bottom: 20px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  }

  /* ===== Progress ===== */

  .progress-bar {
    height: 8px;
    background: #e5e7eb;
    border-radius: 4px;
    margin: 15px 0;
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    background: #2563eb;
    width: 0%;
    transition: width 0.3s ease;
  }

  /* ===== Score & Timer ===== */

  .score { font-weight: 600; margin-bottom: 8px; }
  .timer { font-size: 14px; color: #ef4444; margin-bottom: 10px; }

  /* ===== QCM ===== */

  .qcm label {
    display: block;
    padding: 10px;
    border-radius: 8px;
    margin-bottom: 10px;
    background: #f9fafb;
    cursor: pointer;
    transition: all 0.2s;
  }

  .qcm label.correct {
    background: #dcfce7;
    border: 1px solid #22c55e;
  }

  .qcm label.wrong {
    background: #fee2e2;
    border: 1px solid #ef4444;
  }

  .qcm label:hover { background: #e5e7eb; }

  .validate-btn, .restart-btn {
    margin-top: 15px;
    padding: 10px 15px;
    border-radius: 8px;
    border: none;
    background: #2563eb;
    color: white;
    cursor: pointer;
  }

  .badge {
    margin-top: 15px;
    padding: 8px 12px;
    background: gold;
    border-radius: 8px;
    font-weight: bold;
    display: inline-block;
  }

  /* Animation */
  .question-container {
    transition: opacity 0.3s ease, transform 0.3s ease;
  }

  .fade-out { opacity: 0; transform: translateX(-10px); }
  .fade-in { opacity: 1; transform: translateX(0); }

  /* ===== Mobile ===== */

  .menu-toggle { display: none; }
  .overlay { display: none; }

  @media (max-width: 768px) {

    .sidebar {
      position: fixed;
      top: 0;
      left: 0;
      height: 100%;
      transform: translateX(-100%);
      z-index: 1000;
    }

    .sidebar.active { transform: translateX(0); }

    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.4);
      display: none;
      z-index: 900;
    }

    .overlay.active { display: block; }

    .menu-toggle {
      display: block;
      position: fixed;
      top: 15px;
      left: 15px;
      background: white;
      border: none;
      padding: 8px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
      z-index: 1100;
      cursor: pointer;
    }
  }

  .exercise-statement {
    background: #f9fafb;
    padding: 15px;
    border-radius: 10px;
    margin-top: 15px;
    border-left: 4px solid #2563eb;
  }

  .exercise-statement h4 {
    margin-top: 0;
    font-size: 14px;
    color: #2563eb;
  }

  .exercise-statement p {
    margin: 6px 0;
    font-size: 14px;
    color: #374151;
  }
  .hidden {
    display: none;
  }

  .result-card {
    text-align: center;
    animation: fadeInScale 0.5s ease;
  }

  .result-icon {
    font-size: 50px;
    margin-bottom: 10px;
  }

  @keyframes fadeInScale {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  .upload-zone {
    margin-bottom: 25px;
  }

  /* Drop Zone */
  .drop-zone {
    border: 2px dashed #d1d5db;
    padding: 20px;
    text-align: center;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s ease;
    background: #f9fafb;
  }

  .drop-zone:hover {
    border-color: #2563eb;
    background: #eff6ff;
  }

  .drop-zone.dragover {
    border-color: #2563eb;
    background: #dbeafe;
  }

  .upload-icon {
    font-size: 28px;
    margin-bottom: 8px;
  }

  .upload-sub {
    font-size: 12px;
    color: #6b7280;
  }

  /* Preview */
  .file-preview {
    margin-top: 10px;
    padding: 8px 12px;
    background: #e0f2fe;
    border-radius: 8px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
  }

  .remove-file {
    background: transparent;
    border: none;
    cursor: pointer;
    font-size: 14px;
  }

  /* Spinner */
  .upload-spinner {
    margin-top: 12px;
    width: 24px;
    height: 24px;
    border: 3px solid #e5e7eb;
    border-top: 3px solid #2563eb;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    margin-left: auto;
    margin-right: auto;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  .hidden {
    display: none;
  }

</style>