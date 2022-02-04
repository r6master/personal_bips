import time, os, fnmatch, shutil
import matplotlib.pyplot as plt
from energy_calc import t_energy_of_bin
from conversion_functions import *


global dlist_all_pts
global bin_list


def plot_LEDs(this_bin, dlist):
    fig = plt.figure(figsize=(21, 7))
    ax1 = fig.add_subplot(1, 3, 1)
    for this_dict in get_bin_dlist(this_bin, dlist):
        #ax1.plot(this_dict['xy_coord'][0] * 964 / 358, this_dict['xy_coord'][1] * 997 / 370, '.', color='r')
        ax1.plot(this_dict['xy_coord'][0], this_dict['xy_coord'][1], '.', color='r')
    plt.draw()
    plt.pause(10)


def zplt(dict, color):
    #plt.plot(dict['xy_coord'][0] * 964 / 358, dict['xy_coord'][1] * 997 / 370, '.', color=color)
    plt.plot(dict['xy_coord'][0], dict['xy_coord'][1], '.', color=color)


# plot
def plot_all_bins(bin_list, dlist, pause):
    x_coords = []
    y_coords = []
    for dict in dlist:
        x_coords.append(dict['xy_coord'][0])
        y_coords.append(dict['xy_coord'][1])
    if max(y_coords) == min(y_coords):
        plot_all_bins1(bin_list, dlist, pause)
    elif (max(x_coords) - min(x_coords)) / (max(y_coords) - min(y_coords)) <= 1.5:
        plot_all_bins1(bin_list, dlist, pause)
    else:
        plot_all_bins2(bin_list, dlist, pause)

def plot_all_bins1(bin_list, dlist, pause):
    color = ['r', 'b', 'g', 'm', 'c', 'y', 'k', 'w']
    #color = ['g', 'b', 'r', 'm', 'c', 'y', 'k', 'w']
    # fig, ax = plt.subplots(figsize=(10, 10))
    x_size = 5 * (len(bin_list) + 1)
    fig, ax = plt.subplots(1, (len(bin_list) + 1), figsize=(x_size, 5))
    plt.xticks([]), plt.yticks([])
    bx = fig.add_subplot(1, len(bin_list) + 1, len(bin_list) + 1)
    plt.xticks([]), plt.yticks([])
    for this_bin in bin_list:
        x = bin_list.index(this_bin)
        ax = fig.add_subplot(1, len(bin_list) + 1, x + 1)
        plt.xticks([]), plt.yticks([])
        bin_assigned = get_bin_dlist(this_bin, dlist)
        for this_dict in dlist:
            #ax.plot(this_dict['xy_coord'][0] * 964 / 358, this_dict['xy_coord'][1] * 997 / 370, '.', color='w')
            ax.plot(this_dict['xy_coord'][0], this_dict['xy_coord'][1], '.', color='w')
        for this_dict in bin_assigned:
            #ax.plot(this_dict['xy_coord'][0] * 964 / 358, this_dict['xy_coord'][1] * 997 / 370, '.', color=color[x])
            #bx.plot(this_dict['xy_coord'][0] * 964 / 358, this_dict['xy_coord'][1] * 997 / 370, '.', color=color[x])
            ax.plot(this_dict['xy_coord'][0], this_dict['xy_coord'][1], '.', color=color[x])
            bx.plot(this_dict['xy_coord'][0], this_dict['xy_coord'][1], '.', color=color[x])
    plt.draw()
    t = time.localtime()
    timestamp = time.strftime('%b-%d-%Y_%H%M%S', t)
    #backup_name = ('./plot_result/result_plot' + timestamp + '.png')
    #backup_name = ('E:/0.AI바우처/python/672_coordinates/plot_result' + timestamp + '.png')
    #plt.savefig(backup_name)
    plt.pause(pause)


def plot_all_bins2(bin_list, dlist, pause):
    color = ['r', 'b', 'g', 'm', 'c', 'y', 'k', 'w']
    # fig, ax = plt.subplots(figsize=(10, 10))
    y_size = 5 * (len(bin_list) + 1)
    fig, ax = plt.subplots((len(bin_list) + 1), 1, figsize=(15, y_size))
    plt.xticks([]), plt.yticks([])
    bx = fig.add_subplot(len(bin_list) + 1, 1, len(bin_list) + 1)
    plt.xticks([]), plt.yticks([])
    for this_bin in bin_list:
        x = bin_list.index(this_bin)
        ax = fig.add_subplot(len(bin_list) + 1, 1, x + 1)
        plt.xticks([]), plt.yticks([])
        bin_assigned = get_bin_dlist(this_bin, dlist)
        for this_dict in dlist:
            # ax.plot(this_dict['xy_coord'][0] * 964 / 358, this_dict['xy_coord'][1] * 997 / 370, '.', color='w')
            ax.plot(this_dict['xy_coord'][0], this_dict['xy_coord'][1], '.', color='w')
        for this_dict in bin_assigned:
            # ax.plot(this_dict['xy_coord'][0] * 964 / 358, this_dict['xy_coord'][1] * 997 / 370, '.', color=color[x])
            # bx.plot(this_dict['xy_coord'][0] * 964 / 358, this_dict['xy_coord'][1] * 997 / 370, '.', color=color[x])
            ax.plot(this_dict['xy_coord'][0], this_dict['xy_coord'][1], '.', color=color[x])
            bx.plot(this_dict['xy_coord'][0], this_dict['xy_coord'][1], '.', color=color[x])
    plt.draw()
    t = time.localtime()
    timestamp = time.strftime('%b-%d-%Y_%H%M%S', t)
    #backup_name = ('./plot_result/result_plot' + timestamp + '.png')
    #plt.savefig(backup_name)
    plt.pause(pause)


def plot_bin(dlist_all_pts, bin, color, pause):
    # color = {'b', 'g', 'r', 'c', 'm', 'y', 'k', 'w'}
    fig, ax = plt.subplots(figsize=(7, 7))
    this_bin_list = get_bin_dlist(bin, dlist_all_pts)
    for this_dict in this_bin_list:
        zplt(this_dict, color)
    plt.draw()
    plt.pause(pause)


def plot_string(dlist_all_pts, pause):
    # color = {'b', 'g', 'r', 'c', 'm', 'y', 'k', 'w'}
    color = ['b', 'g', 'r', 'c', 'm', 'y', 'k']
    fig, ax = plt.subplots(figsize=(7, 7))
    for this_dict in dlist_all_pts:
        this_color = int(this_dict['string']) % 7
        zplt(this_dict, color[this_color])
    plt.draw()
    plt.pause(pause)


#def print_output(bin_list, dlist_all_pts):
def print_output(bin_list, dlist_all_pts, r_result):
    total_energy = 0
    #_print('')
    for i in bin_list:
        this_bin_list = []
        #total_energy_of_this_bin = t_energy_of_bin(i, dlist_all_pts)
        bom_record = ''
        for j in get_bin_dlist(i, dlist_all_pts):
            this_bin_list.append(j['id'])
            bom_record += j['id'] + ','
        #_print(f"{i}: {len(this_bin_list)} LEDs")#, Total energy: {round(total_energy_of_this_bin, 5)}")
        # print(this_bin_list)
        #_print(bom_record[:len(bom_record) - 1])
        #total_energy += total_energy_of_this_bin
    #print(f"\nTotal energy of all bins: {round(total_energy, 5)} \n\n")

    bom_record = ''
    for i in bin_list:
        this_bin_list = []
        for j in get_bin_dlist(i, dlist_all_pts):
            this_bin_list.append(j['id'])
            bom_record += j['id'] + ':'
        #print(f"{i}: {len(this_bin_list)} LEDs")#, Total energy: {round(total_energy_of_this_bin, 5)}")
        # print(this_bin_list)
        bom_record = bom_record.rstrip(bom_record[-1])
        bom_record += ';'
    #print(bom_record[:len(bom_record) - 1], r_result)
    print(bom_record, r_result)
    return