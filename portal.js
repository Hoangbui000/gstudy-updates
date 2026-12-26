const el = id => document.getElementById(id);
function list(ul, notes) {
  for (const note of notes) {
    const li = document.createElement('li');
    li.textContent = note;
    ul.append(li);
  }
}

async function init() {
  const response = await fetch('./versions.json', {cache:'no-store'});
  if (!response.ok) throw Error('Missing catalog');
  const [release, ...older] = await response.json();
  const url = `https://github.com/Hoangbui000/gstudy-updates/releases/download/v${release.version}/GStudy-v${release.version}.apk`;
  if (release.downloadUrl !== url) throw Error('Invalid download link');
  el('download').href = url;
  document.title = `GStudy ${release.version} · Tải và cập nhật`;
  el('version').textContent = release.version;
  const date = release.releaseDate.split('-').reverse().join('/');
  const size = (release.bytes / 1e6).toLocaleString('vi-VN', {maximumFractionDigits:2});
  el('info').textContent = `${date} · ${size} MB · Android 8.0+`;
  el('filename').textContent = `${release.apkFileName} · Bản dựng ${release.buildNumber} (thử nghiệm)`;
  list(el('notes'), release.releaseNotes);
  for (const v of older) {
    const heading = document.createElement('h3');
    heading.textContent = `${v.version} · ${v.title}`;
    const ul = document.createElement('ul');
    list(ul, v.releaseNotes);
    el('history').append(heading, ul);
  }
  el('hash').textContent = release.sha256;
  el('copy').disabled = false;
  el('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(release.sha256);
      el('copy').textContent = 'Đã sao chép mã SHA-256';
    } catch {
      el('copy').textContent = 'Hãy chọn mã để sao chép thủ công.';
    }
  };
}

init().catch(() => {
  el('status').classList.add('error');
  el('status').textContent = 'Không đọc được phiên bản. Mở GitHub Releases để tải APK.';
  el('download').querySelector('span').textContent = 'Mở GitHub Releases';
});
