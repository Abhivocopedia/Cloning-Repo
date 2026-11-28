const copyButton = document.getElementById("copy-btn");
const repositoryUrl = document.getElementById("repo-link");
const copyStatus = document.getElementById("copy-status");

copyButton.addEventListener("click", async () => {
  const url = repositoryUrl.textContent.trim();

  try {
    await navigator.clipboard.writeText(url);
    copyButton.textContent = "Copied";
    copyStatus.textContent = "Repository URL copied to clipboard.";
  } catch (error) {
    copyStatus.textContent = "Copy unavailable. Select and copy the URL manually.";
  }

  window.setTimeout(() => {
    copyButton.textContent = "Copy";
  }, 1800);
});
