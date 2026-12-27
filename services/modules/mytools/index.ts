const NATIVE_HOST = 'app.mytools.desktop'
const MENU_ID = 'my-tools'
const ADD_VOCAB_MENU_ID = 'my-tools-add-vocab'

export function buildAddVocabMessage(word: string) {
  return {
    tool: 'vocab' as const,
    data: { action: 'add' as const, word },
  }
}

export function registerMyToolsContextMenu() {
  browser.runtime.onInstalled.addListener(() => {
    void resetMenus()
  })

  ensureMenus()

  browser.contextMenus.onClicked.addListener((info) => {
    if (info.menuItemId !== ADD_VOCAB_MENU_ID) {
      return
    }

    const word = info.selectionText
    if (!word?.trim()) {
      return
    }

    void browser.runtime
      .sendNativeMessage(NATIVE_HOST, buildAddVocabMessage(word))
      .catch((error) =>
        console.warn('[mytools] failed to add vocab via native host', error),
      )
  })
}

async function resetMenus() {
  try {
    await browser.contextMenus.removeAll()
  } catch (error) {
    console.warn('[mytools] failed to clear context menus', error)
    return
  }

  ensureMenus()
}

function ensureMenus() {
  createMenu({
    id: MENU_ID,
    title: 'My Tools',
    contexts: ['selection'],
  })
  createMenu({
    id: ADD_VOCAB_MENU_ID,
    parentId: MENU_ID,
    title: 'Add Vocab',
    contexts: ['selection'],
  })
}

function createMenu(properties: Browser.contextMenus.CreateProperties) {
  browser.contextMenus.create(properties, () => {
    const error = browser.runtime.lastError
    if (error && !/duplicate/i.test(error.message ?? '')) {
      console.warn(
        '[mytools] failed to create context menu',
        properties.id,
        error,
      )
    }
  })
}
