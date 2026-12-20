import { mkdir, writeFile } from 'node:fs/promises';

const branches = [
  { id: 'c', name: '阅读 C', tag: 'mine', repo: 'CCSSNE/legadoC', term: 'legado-branch-c', pinned: true, note: '站长开发。' },
  {
    id: 'original',
    name: '阅读 原版',
    tag: 'original',
    repo: 'gedoor/legado',
    term: 'legado-branch-original',
    forksUrl: 'https://github.com/gedoor/legado/forks',
    skipAutoForks: true,
    forks: [{ name: 'CCSSNE/legado', repo: 'CCSSNE/legado', url: 'https://github.com/CCSSNE/legado' }],
    backupRelease: { repo: 'CCSSNE/legado', tag: '3.26.04271714' },
    manualAbandoned: '上游仓库已删除，作者停止维护'
  },
  {
    id: 'tauri',
    name: '阅读 Tauri',
    tag: 'tauri',
    repo: 'LegadoTeam/Legado-Tauri',
    term: 'legado-branch-tauri',
    forksUrl: 'https://github.com/LegadoTeam/Legado-Tauri/forks',
    skipAutoForks: true,
    forks: [{ name: 'CCSSNE/Legado-Tauri', repo: 'CCSSNE/Legado-Tauri', url: 'https://github.com/CCSSNE/Legado-Tauri' }],
    backupRelease: { repo: 'CCSSNE/Legado-Tauri', tag: 'v0.9.9-20260528195115-b00000093' },
    manualAbandoned: '作者声明删除仓库，停止维护'
  },
  { id: 'harmony', name: '阅读 鸿蒙版', tag: 'harmony', repo: 'mgz0227/legado-Harmony', term: 'legado-branch-harmony' },
  { id: 'md3', name: '阅读 MD3', tag: 'md3', repo: 'HapeLee/legado-with-MD3', term: 'legado-branch-md3' },
  {
    id: 'moben',
    name: '墨本阅读',
    tag: 'moben',
    repo: 'Mupceet/EssentialReader',
    term: 'legado-branch-moben',
    note: 'MD3 下游，墨水屏增强发行版：轻量单界面墨水屏模式 + MD3 完整模式双模式。'
  },
  { id: 'sigma', name: '阅读 Sigma / 阅读 Plus / 洛娅橙版 / lyc版', tag: 'plus', repo: 'Luoyacheng/legado-E', term: 'legado-branch-sigma' },
  { id: 'main', name: '阅读Beta / 喵公子版', tag: 'beta', repo: 'LegadoTeam/legado', term: 'legado-branch-main' },
  { id: 'archive', name: '阅读 Archive', tag: 'archive', repo: 'Rimchars/legado', term: 'legado-branch-archive' },
  {
    id: 'max',
    name: '阅读 MAX怣疯版',
    tag: 'max',
    repo: 'youfengknight/Legado_Max',
    term: 'legado-branch-max',
    note: '原版 MAX 已宣布不再维护，家族各分支独立发版。',
    skipAutoForks: true,
    forks: [{ name: 'legado-backup/legado-max', repo: 'legado-backup/legado-max', url: 'https://github.com/legado-backup/legado-max' }],
    backupRelease: { repo: 'legado-backup/legado-max', tag: 'backup-release/340886665-6c81df09dd6b711305230106c1ad92b822ee2a47d0f31b48e65e02ae14f0edf6' },
    manualAbandoned: '上游仓库已删除，作者已声明不再维护'
  },
  {
    id: 'max-sum',
    name: '阅读 MAX SUM版',
    tag: 'max-sum',
    repo: 'Suml-1/Legado_Max',
    term: 'legado-branch-max-sum',
    note: '独立发版，目前 MAX 家族最活跃的版本。'
  },
  {
    id: 'max-cichen',
    name: '阅读 MAX 辞晨版',
    tag: 'max-cichen',
    repo: 'GEd520/legados',
    term: 'legado-branch-max-cichen',
    note: '独立仓库，有自己的 APK 发布。'
  },
  {
    id: 'mr',
    name: '阅读 MR',
    tag: 'mr',
    repo: 'DandanLLab/mr',
    term: 'legado-branch-mr',
    note: 'Flutter 跨平台重写，兼容 Legado 书源规则，发布 Android/iOS/鸿蒙 安装包。'
  },
  { id: 'r', name: '阅读 R', tag: 'r', repo: 'refgd/legado', term: 'legado-branch-r' },
  { id: 'shutiao', name: '薯条版', tag: 'shutiao', repo: 'huajideshutiao/legado', term: 'legado-branch-shutiao' },
  { id: 'jingshiro', name: 'Jingshiro 版', tag: 'jingshiro', repo: 'Jingshiro/legado', term: 'legado-branch-jingshiro' },
  { id: 't', name: '阅读 T', tag: 't', repo: 'skybbk1001/legadoT', term: 'legado-branch-t' },
  { id: 'ng', name: '阅读 NG', tag: 'ng', repo: 'joestar817/legado_NG', term: 'legado-branch-ng' },
  {
    id: 'fu',
    name: '阅融Fu',
    tag: 'fu',
    repo: 'h166278/legado_FU',
    term: 'legado-branch-fu',
    note: '原名阅读 FU，集成各版本优点，基于阅读 NG（同源非 fork）。'
  },
  { id: 'pp', name: '阅读PP', tag: 'pp', repo: 'damifan3/legadoPP', term: 'legado-branch-pp', note: '阅读 Sigma 分支。' },
  { id: 'x', name: '阅读 X', tag: 'x', repo: 'XziXmn/legado-X', term: 'legado-branch-x', note: '阅读 Sigma 分支。' },
  { id: 'm', name: '阅读 M', tag: 'm', repo: 'syq17496152/legado', term: 'legado-branch-m' },
  {
    id: 'iyuedu',
    name: 'i阅读',
    tag: 'iyuedu',
    repo: 'legado-backup/iyuedu',
    term: 'legado-branch-iyuedu',
    skipAutoForks: true,
    allowNoRelease: true,
    upstreamUrl: 'https://cnb.cool/mingwuyan/iyuedu',
    note: 'z阅读的非内置ttsserver版本，不建议独立使用。'
  },
  {
    id: 'eink',
    name: '阅读E-ink',
    tag: 'eink',
    repo: 'legado-backup/eink',
    term: 'legado-branch-eink',
    skipAutoForks: true,
    allowNoRelease: true,
    gitee: 'lyj09x/legado',
    upstreamUrl: 'https://gitee.com/lyj09x/legado',
    note: '墨水屏（E-ink）优化分支，分叉自 Sigma（legado-E）；源码与 APK 发布自 Gitee，GitHub 镜像 `legado-backup/eink` 作备份。'
  },
  {
    id: 'sk',
    name: '阅读 SK',
    tag: 'sk',
    repo: 'skxingyu/legado-sk',
    term: 'legado-branch-sk',
    note: '阅读 C 分支：听书界面与体验优化，内置 Edge Next 语音引擎。'
  },
  {
    id: 'xuanjuan',
    name: '玄卷',
    tag: 'xuanjuan',
    repo: '24257/novel-helper',
    term: 'legado-branch-xuanjuan',
    note: '基于 Legado 定制的网文小助手。'
  },
  {
    id: 'sanmu',
    name: '三目阅读',
    tag: 'sanmu',
    repo: 'huage2580/yuedu_hd',
    term: 'legado-branch-sanmu',
    note: 'Flutter 重写的阅读 HD 版，发布 Android / Windows 安装包。'
  },
  {
    id: 'manxia',
    name: '漫匣阅读',
    tag: 'manxia',
    repo: 'DaLongZhuaZi/manxia',
    term: 'legado-branch-manxia',
    note: '阅读原版重构，鸿蒙 Next 版。'
  },
  {
    id: 'cmbok',
    name: 'Cmbok',
    tag: 'cmbok',
    repo: 'hlning/cmbok_app',
    term: 'legado-branch-cmbok',
    note: '独立多平台应用，发布 Windows / iOS / 安卓安装包，兼容阅读书源。',
    skipAutoForks: true,
    forks: [{ name: 'legado-backup/legado-cmbok', repo: 'legado-backup/legado-cmbok', url: 'https://github.com/legado-backup/legado-cmbok' }],
    backupRelease: { repo: 'legado-backup/legado-cmbok', tag: 'backup-release/424308142-bdc8bf705b3c5e37162804881a0e87bdc6d272f266e211e4576dcfa792d44c71' },
    manualAbandoned: '上游仓库已删除，作者停止维护'
  },
  {
    id: 'nexhub',
    name: 'NexHub',
    tag: 'nexhub',
    repo: 'nexhub-app/Nexhub',
    term: 'legado-branch-nexhub',
    note: '独立多平台应用，动漫 / 漫画 / 小说 / 影视聚合，发布安卓 / Linux / macOS / Windows 安装包。'
  },
  {
    id: 'lightread',
    name: 'LightRead 轻阅',
    tag: 'lightread',
    repo: 'yzfly/LightRead',
    term: 'legado-branch-lightread',
    note: '独立多平台应用，开源本地优先电子书阅读器，发布 Linux / macOS / Windows / 安卓安装包。'
  },
  {
    id: 'moread',
    name: '墨知 MoRead',
    tag: 'moread',
    repo: 'ovo066/MoRead',
    term: 'legado-branch-moread',
    note: '原生 Android 本地小说阅读器 + AI 伴读。'
  }
];

// 预备观察名单：还不符合收录标准，仅挂工作流防跑路备份。
// hidden=true → 写进 branches.json 但前端不显示、不计数；fork-versions 照常 fork/同步。
const watchlist = [
  {
    id: 'k',
    name: '阅读 K',
    tag: 'k',
    repo: 'stwy0716/legado-K',
    term: 'legado-branch-k',
    hidden: true,
    allowNoRelease: true,
    note: '预备观察，未达收录标准，仅防跑路备份，不展示不计数。'
  }
];

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'legado-wiki-data-updater'
};

if (token) {
  headers.Authorization = `Bearer ${token}`;
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const halfYearMs = 183 * 24 * 60 * 60 * 1000;

function normalizeRelease(release) {
  return {
    name: release.name,
    tagName: release.tag_name,
    prerelease: release.prerelease,
    publishedAt: release.published_at,
    createdAt: release.created_at,
    body: release.body,
    assets: Array.isArray(release.assets)
      ? release.assets.map(asset => ({
          name: asset.name,
          size: asset.size,
          browserDownloadUrl: asset.browser_download_url
        }))
      : []
  };
}

async function githubJson(path) {
  const response = await fetch(`https://api.github.com${path}`, { headers });
  if (!response.ok) {
    throw new Error(`GitHub API ${response.status}`);
  }
  return response.json();
}

// Gitee 上游（非 GitHub 分支，如 阅读E-ink）：匿名 API + 重试，超时防卡 Action
async function giteeJson(path) {
  let lastError = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await fetch(`https://gitee.com/api/v5${path}`, {
        headers: { 'User-Agent': 'legado-wiki-data-updater' },
        signal: AbortSignal.timeout(20000)
      });
      if (!response.ok) throw new Error(`Gitee API ${response.status}`);
      return response.json();
    } catch (error) {
      lastError = error;
      await sleep(2000);
    }
  }
  throw lastError;
}

// Gitee 资产不带 size，用 HEAD 补 Content-Length；失败留空（前端显示 0 B）
async function headContentLength(url) {
  if (!url) return null;
  try {
    const response = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(15000) });
    if (!response.ok) return null;
    const length = Number(response.headers.get('content-length'));
    return Number.isFinite(length) && length > 0 ? length : null;
  } catch {
    return null;
  }
}

async function normalizeGiteeRelease(release) {
  const assets = [];
  for (const asset of release.assets || []) {
    assets.push({
      name: asset.name,
      size: asset.size ?? await headContentLength(asset.browser_download_url),
      browserDownloadUrl: asset.browser_download_url
    });
  }
  return {
    name: release.name,
    tagName: release.tag_name,
    prerelease: Boolean(release.prerelease),
    publishedAt: release.created_at,
    createdAt: release.created_at,
    body: release.body || null,
    assets
  };
}

async function hydrateBranch(branch) {
  const result = { ...branch, stars: null, sourceUpdatedAt: null, githubArchived: false, release: null, errors: [] };

  if (branch.gitee) {
    // 非 GitHub 上游（Gitee）：元数据与 Release 走 Gitee API；镜像仓仅作备份，不查 GitHub
    try {
      const repo = await giteeJson(`/repos/${branch.gitee}`);
      result.stars = repo.stargazers_count ?? 0;
      result.sourceUpdatedAt = repo.pushed_at ?? null;
      result.githubArchived = false;
    } catch (error) {
      result.errors.push(`仓库信息同步失败：${error.message}`);
    }

    await sleep(250);

    try {
      const release = await giteeJson(`/repos/${branch.gitee}/releases/latest`);
      result.release = await normalizeGiteeRelease(release);
    } catch (error) {
      result.errors.push(`版本信息同步失败：${error.message}`);
    }
  } else {
    try {
      const repo = await githubJson(`/repos/${branch.repo}`);
      result.stars = repo.stargazers_count;
      result.sourceUpdatedAt = repo.pushed_at;
      result.githubArchived = repo.archived;
      result.fork = repo.fork;
      result.forkOf = repo.parent?.full_name ?? null;
    } catch (error) {
      result.errors.push(`仓库信息同步失败：${error.message}`);
    }

    await sleep(250);

    try {
      const releases = await githubJson(`/repos/${branch.repo}/releases?per_page=1`);
      if (Array.isArray(releases) && releases.length > 0) {
        result.release = normalizeRelease(releases[0]);
      }
    } catch (error) {
      result.errors.push(`版本信息同步失败：${error.message}`);
    }

    if (!result.release && branch.backupRelease) {
      await sleep(250);
      try {
        const release = await githubJson(`/repos/${branch.backupRelease.repo}/releases/tags/${branch.backupRelease.tag}`);
        result.release = normalizeRelease(release);
        // 过滤掉备份系统内部的来源清单，页面只展示可下载的安装包
        result.release.assets = (result.release.assets || []).filter(asset => !/^legado-backup-manifest-/.test(asset.name || ''));
        result.release.sourceRepo = branch.backupRelease.repo;
        result.release.sourceUrl = release.html_url;
      } catch (error) {
        result.errors.push(`补档版本同步失败：${error.message}`);
      }
    }
  }

  if (branch.manualAbandoned) {
    result.abandoned = '弃坑';
    result.abandonedReason = branch.manualAbandoned;
  } else if (!result.release) {
    if (branch.allowNoRelease) {
      // 仅源码收录的镜像仓库无 Release 属预期，不自动判弃坑
    } else {
      const sourceTime = Date.parse(result.sourceUpdatedAt || '');
      const sourceStale = !Number.isFinite(sourceTime) || Date.now() - sourceTime > halfYearMs;
      if (sourceStale) {
        result.abandoned = '弃坑';
        result.abandonedReason = '无公开 Release，且源码超过半年未更新';
      }
    }
  } else {
    const releaseTime = Date.parse(result.release.publishedAt || result.release.createdAt || '');
    if (Number.isFinite(releaseTime) && Date.now() - releaseTime > halfYearMs) {
      const sourceTime = Date.parse(result.sourceUpdatedAt || '');
      const sourceStale = !Number.isFinite(sourceTime) || Date.now() - sourceTime > halfYearMs;
      if (sourceStale) {
        result.abandoned = '弃坑';
        result.abandonedReason = 'Release 与源码均超过半年未更新';
      }
    }
  }

  if (Array.isArray(branch.forks) && branch.forks.length) {
    result.forks = [];
    for (const fork of branch.forks) {
      await sleep(250);
      if (!fork.repo) {
        result.forks.push(fork);
        continue;
      }

      try {
        const repo = await githubJson(`/repos/${fork.repo}`);
        result.forks.push({
          name: fork.name || repo.full_name,
          repo: fork.repo,
          url: repo.html_url,
          stars: repo.stargazers_count,
          updatedAt: repo.pushed_at
        });
      } catch (error) {
        result.forks.push({
          name: fork.name || fork.repo,
          repo: fork.repo,
          url: fork.url || `https://github.com/${fork.repo}`,
          error: error.message
        });
      }
    }
  }

  if (branch.forksUrl && !branch.skipAutoForks) {
    await sleep(250);
    try {
      const forks = await githubJson(`/repos/${branch.repo}/forks?sort=stargazers&per_page=5`);
      const existing = new Set((result.forks || []).map(fork => fork.repo || fork.name));
      const autoForks = Array.isArray(forks)
        ? forks
            .filter(fork => !existing.has(fork.full_name))
            .map(fork => ({
            name: fork.full_name,
            repo: fork.full_name,
            url: fork.html_url,
            stars: fork.stargazers_count,
            updatedAt: fork.pushed_at
          }))
        : [];
      result.forks = [...(result.forks || []), ...autoForks];
    } catch (error) {
      result.errors.push(`Fork 同步失败：${error.message}`);
      result.forks = result.forks || [];
    }
  }

  if (Array.isArray(branch.relatedRepos) && branch.relatedRepos.length) {
    result.relatedRepos = [];
    for (const related of branch.relatedRepos) {
      await sleep(250);
      try {
        const repo = await githubJson(`/repos/${related.repo}`);
        result.relatedRepos.push({
          repo: related.repo,
          label: related.label,
          url: repo.html_url,
          stars: repo.stargazers_count,
          updatedAt: repo.pushed_at
        });
      } catch (error) {
        result.relatedRepos.push({
          repo: related.repo,
          label: related.label,
          url: `https://github.com/${related.repo}`,
          error: error.message
        });
      }
    }
  }

  await sleep(250);
  return result;
}

const hydrated = [];
for (const branch of [...branches, ...watchlist]) {
  hydrated.push(await hydrateBranch(branch));
}

hydrated.sort((left, right) => {
  if (left.pinned && !right.pinned) return -1;
  if (!left.pinned && right.pinned) return 1;
  return (right.stars ?? -1) - (left.stars ?? -1);
});

const data = {
  generatedAt: new Date().toISOString(),
  branches: hydrated
};

await mkdir('data', { recursive: true });
await writeFile('data/branches.json', `${JSON.stringify(data, null, 2)}\n`, { encoding: 'utf8' });
