chrome.runtime.onInstalled.addListener(() => {
  console.info("WebMCP extension installed.");
});

chrome.action.onClicked.addListener(async (tab) => {
  if (tab.windowId === undefined) {
    console.error("Could not open side panel.");
    return;
  }
  await chrome.sidePanel.open({ windowId: tab.windowId });
});