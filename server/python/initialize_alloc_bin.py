import numpy as np
import matplotlib.pyplot as plt
import csv
from skimage.util import img_as_float
from skimage import io
from skimage import segmentation
from skimage.filters.rank import core_cy_3d
from skimage.color import rgb2gray
from skimage.measure import regionprops
import random
from math import sqrt
import matplotlib
import time, os, fnmatch, shutil
from conversion_functions import *
cmap = matplotlib.colors.ListedColormap(np.random.rand(256,3))


def read_coordinate_data(data_file, dlist):
    f = open(data_file, 'r', newline='', encoding='utf-8-sig')
    reader = csv.reader(f)
    for row in reader:
        xy_coord = [float(row[1]), float(row[2])]
        e_for_weight = ''
        if len(row) <= 3:
            string = ''
            alloc_bin = ''
        elif len(row) <= 4:
            string = row[3]
            alloc_bin = ''
        else:
            string = row[3]
            alloc_bin = row[4]
        dlist.append({'id': row[0], 'xy_coord': xy_coord, 'string': string, 'alloc_bin': alloc_bin, 'pt_list': [], 'e_for_weight': e_for_weight})
    set_e_for_weight(dlist)


def set_e_for_weight(dlist):
    for dict1 in dlist:
        e_for_weight = 0
        for dict2 in dlist:
            if dict1 != dict2:
                e_for_weight += 1 / ((np.square(dict1['xy_coord'][0] - dict2['xy_coord'][0])) + (
                    np.square(dict1['xy_coord'][1] - dict2['xy_coord'][1])))
        dict1['e_for_weight'] = e_for_weight
        #print(e_for_weight)
        #dict1['e_for_weight'] = 1
    return


def sort_binlist(dlist):
    alloc_bin_list = []
    for i in dlist:
        alloc_bin_list.append(i['alloc_bin'])
    bin_list = sorted(list(set(alloc_bin_list)))
    last_bin = 'bin' + str(len(bin_list))
    set_alloc_bin(last_bin, get_bin_dlist('', dlist))
    if bin_list[0] == '':
        del bin_list[0]
        bin_list.append(last_bin)
    #_print(f"Number of bins: {len(bin_list)}")
    #_for i in bin_list:
        #_print(f"{i}: {len(get_bin_dlist(i, dlist))} LEDs")
    return bin_list


def select_algorithm(bin_list, dlist):
    k = round(float(len(get_bin_dlist(bin_list[1], dlist))) / float(len(get_bin_dlist(bin_list[0], dlist))),2)
    if k < 3.0:
        al = '2'
        #_print('Default algorithm is energy based on 2 bins(2).')
    elif k < 10:
        al = '1'
        #_print('Default algorithm is energy based on 1 bin only(1).')
    else:
        al = 'd'
        #_print('Default algorithm is nearest distance(d).')
    while True:
        user_input = input("To change algorithm, enter '2', '1' or 'd': \nHit enter to use default algorithm ...: ")
        if user_input == '':
            break
        elif user_input in ['2', '1', 'd']:
            al = user_input
            break
        #_else:
            #_print("Enter '2' for energy based on 2 bins, '1' for energy based on 1 bin and 'd' for nearest distance. ")
    return al


#initialize_alloc_bin('superpixel', 'bin1', min(bin1_count, bin2_count), dlist_all_pts, '', '')
def initialize_alloc_bin(arg1, arg2, arg3, arg4, arg5, arg6):
    #_print('initializing...')
    #_if arg6 == 'Y':
        #_print('Bin size must be multiples of number of strings. \n')
    if arg1 == 'superpixel':
        use_superpixel(arg2, arg3, arg4)
    elif arg1 == 'random':
        if arg6 == '' or arg6 == 'N':
            use_random(arg2, arg3, arg4, arg5)
        else:
            use_string(arg2, arg3, arg4, arg5)
    return


def use_string(bin_list, dlist, second_split, bin_name):
    all_strings = []
    for i in dlist:
        all_strings.append(i['string'])
    string_list = sorted(list(set(all_strings)))
    qty_per_string = int(bin_list[0] / len(string_list))
    #_if not isinstance(qty_per_string, int):
        #_print('\nWarning! Bin size is not a multiple of number of string! \n')
    #_print('Re-initializing bin allocation...')
    #_print(f"string_list: {string_list}")
    for i in string_list:
        for j in range(0, qty_per_string):
            list(filter(lambda u: u['string'] == i, dlist))[j]['alloc_bin'] = 'bin1'
    for i in dlist:
        if i['alloc_bin'] != 'bin1':
            i['alloc_bin'] = 'bin2'

def use_random(bin_list, dlist, second_split, bin_name):
    set_alloc_bin('', dlist)
    count = 0
    for i in bin_list:
        count += 1
        if second_split in ['', 'n']:
            bin_number = 'bin' + str(count)
        else:
            bin_number = bin_name + str(count)
        set_alloc_bin(bin_number, random.sample([x for x in dlist if (x['alloc_bin'] == '')], i))


def set_alloc_bin(bin_number, dlist):
    for i in dlist:
        i['alloc_bin'] = bin_number


def assign_AB(dlist):
    for i in dlist:
        if 'A' in i['id']:
            i['alloc_bin'] = 'bin1'
        else:
            i['alloc_bin'] = 'bin2'


def use_superpixel(arg2, arg3, dlist):
    #_print(arg2, arg3)
    x_coords = []
    y_coords = []
    for dict in dlist:
        x_coords.append(dict['xy_coord'][0])
        y_coords.append(dict['xy_coord'][1])
    x_min = int(min(x_coords))
    x_max = int(max(x_coords))
    y_min = int(min(y_coords))
    y_max = int(max(y_coords))
    r = int(round(sqrt((2 / 3.14) * (max(x_coords) - min(x_coords)) * (max(y_coords) - min(y_coords)) / len(dlist))))

    test_pic = []
    for i in range(0, x_max - x_min + 2 * r):
        temp = []
        for j in range(0, y_max - y_min + 2 * r):
            temp.append(0)
        test_pic.append(temp)
    fig, ax = plt.subplots(figsize=(10, 10))

    for dict1 in dlist:
        x1 = dict1['xy_coord'][0]
        y1 = dict1['xy_coord'][1]
        for x in range(int(x1) - r, int(x1) + r):
            for y in range(int(y1) - r, int(y1) + r):
                if (x - x1) ** 2 + (y - y1) ** 2 <= (r ** 2):
                    test_pic[x - x_min + r][y - y_min + r] = 1
    np_pic = np.array(test_pic)
    m_slic = segmentation.slic(np_pic, n_segments=arg3, mask=np_pic > 0.5, start_label=1)
    superpixel_centroids = []
    regions = regionprops(m_slic)

    m_slic2 = np.swapaxes(m_slic, 0, 1)
    m_slic3 = np.flip(m_slic2, 0)
    ax.imshow(m_slic3, cmap=cmap)
    for props in regions:
        cx, cy = props.centroid  # centroid coordinates
        superpixel_centroids.append((cx + x_min - r, cy + y_min - r))
        #plt.plot(cx - x_min + r, -(cy - y_min + r) + y_max + 2 * r, '.', color='r')
    for point in superpixel_centroids:
        min_distance = 100000
        for dict1 in get_bin_dlist('', dlist):
            distance = np.sqrt(
                np.square(point[0] - dict1['xy_coord'][0]) + np.square(point[1] - dict1['xy_coord'][1]))
            if distance < min_distance:
                dict_id = dict1['id']
                min_distance = distance
        id_to_dict(dict_id, dlist)['alloc_bin'] = arg2
    for this_dict in dlist:
        if this_dict['alloc_bin'] == '':
            this_dict['alloc_bin'] = 'bin2'
    plt.pause(1)


'''def use_superpixel(arg2, arg3, arg4, dlist):
    cmap = matplotlib.colors.ListedColormap(np.random.rand(256,3))
    image = img_as_float(io.imread(arg2))
    image_gray = rgb2gray(image)
    m_slic = segmentation.slic(image_gray, n_segments=arg4, mask > 0.5, start_label=1)
    fig, ax = plt.subplots(figsize=(10, 10))
    ax.imshow(m_slic, cmap=cmap)
    superpixel_centroids = []
    regions = regionprops(m_slic)
    for props in regions:
        cx, cy = props.centroid  # centroid coordinates
        #superpixel_centroids.append((cy * 370 / 997, cx * 358 / 964))
        superpixel_centroids.append((cy * 370 / image.shape[0], cx * 358 / image.shape[1]))
        plt.plot(cy, cx, '.', color='r')
    #for dict1 in dlist:
        ##plt.plot(dict1['xy_coord'][0] * 964 / 358, dict1['xy_coord'][1] * 997 / 370, '.', color='yellow')
        #plt.plot(dict1['xy_coord'][0] * image.shape[1] / 358, dict1['xy_coord'][1] * image.shape[0] / 370, '.', color='y')
    for point in superpixel_centroids:
        min_distance = 100000
        for dict1 in get_bin_dlist('', dlist):
            distance = np.sqrt(
                np.square(point[0] - dict1['xy_coord'][0]) + np.square(point[1] - dict1['xy_coord'][1]))
            if distance < min_distance:
                dict_id = dict1['id']
                min_distance = distance
        id_to_dict(dict_id, dlist)['alloc_bin'] = arg3
    #for this_dict in get_bin_dlist(arg3, dlist):
        #ax.plot(this_dict['xy_coord'][0] * image.shape[1] / 358, this_dict['xy_coord'][1] * image.shape[0] / 370, '.', color='black')
    plt.draw()
    t = time.localtime()
    timestamp = time.strftime('%b-%d-%Y_%H%M%S', t)
    backup_name = ('./plot_result/result_plot' + timestamp + '.png')
    plt.savefig(backup_name)
    plt.pause(1)
    for this_dict in dlist:
        if this_dict['alloc_bin'] == '':
            this_dict['alloc_bin'] = 'bin2'
    bin_list = sort_binlist(dlist)
    #print_output(bin_list, dlist)'''


def read_result_data(data_file, dlist):
    f = open(data_file, 'r', newline='', encoding='utf-8-sig')
    reader = csv.reader(f)
    for row in reader:
        xy_coord = [float(row[1]), float(row[2])]
        e_for_weight = ''
        string = ''
        alloc_bin = row[3]
        dlist.append({'id': row[0], 'xy_coord': xy_coord, 'string': string, 'alloc_bin': alloc_bin, 'pt_list': [], 'e_for_weight': e_for_weight})