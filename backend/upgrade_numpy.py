"""
Quick script to upgrade numpy to fix model loading issues
Run: python upgrade_numpy.py
"""
import subprocess
import sys

def upgrade_numpy():
    print("Upgrading numpy to version 2.x to fix model loading...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "--upgrade", "numpy>=2.0.0"])
        print("\n✓ NumPy upgraded successfully!")
        print("\nPlease restart your Flask server for changes to take effect.")
    except subprocess.CalledProcessError as e:
        print(f"\n✗ Error upgrading numpy: {e}")
        print("Try running manually: pip install --upgrade numpy>=2.0.0")

if __name__ == "__main__":
    upgrade_numpy()

