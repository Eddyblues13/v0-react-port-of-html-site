const NOTIFICATION_SOUND_SRC =
  'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2teleQQFFJHO5Jh0EgAwifDqmHAKACqH8e2QYgYAI4rx6YNMCgAcivTliUAOABaJ9uN9NhEAEIn23m8jFwALifjcZxUdAAiK+9xfDBkABYr93FkEFQAEi/7cUwAQAAOL/9xOAAwAA4sA3UkACQADiwHdRAAGAAOLAt1AAAAEAAOLAt0+AAIAAosD3TwAAAACiwPdOwD+/wKLBN06AP3/AosE3ToA/f8CiwTdOgD9/wKLBN06AP3/AosE3ToA/f8='

export function playNotificationSound() {
  try {
    const audio = new Audio(NOTIFICATION_SOUND_SRC)
    audio.volume = 0.3
    audio.play().catch(() => undefined)
  } catch {
    return
  }
}
